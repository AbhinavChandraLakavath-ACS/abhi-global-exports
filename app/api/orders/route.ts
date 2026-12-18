import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createAdminSupabaseClient, createServerSupabaseClient } from '@/lib/supabase/server';
import { dispatchNewBookingEmails, triggerTwilioCallAlert } from '@/lib/notifications';

const OrderItemSchema = z.object({
  productId: z.string().optional(),
  name: z.string().min(1),
  form: z.string().optional(),
  quantityMt: z.number().optional(),
});

const CreateOrderSchema = z.object({
  order_type: z.enum(['BULK_RFQ', 'SAMPLE_1KG']),
  buyer_name: z.string().min(1, 'Buyer name is required'),
  company_name: z.string().min(1, 'Company name is required'),
  buyer_email: z.string().email('Valid business email is required'),
  buyer_phone: z.string().min(4, 'Valid phone / WhatsApp number is required'),
  country: z.string().min(1),
  destination_port: z.string().min(1),
  items: z.array(OrderItemSchema).min(1, 'Select at least one chilli variety'),
  packaging: z.string().default('20kg Jute Bag'),
  incoterm: z.string().default('CIF'),
  notes: z.string().optional().default(''),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = CreateOrderSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid booking data' },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const orderCode = `AGE-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const orderRecord = {
      order_code: orderCode,
      order_type: data.order_type,
      buyer_name: data.buyer_name,
      company_name: data.company_name,
      buyer_email: data.buyer_email,
      buyer_phone: data.buyer_phone,
      country: data.country,
      destination_port: data.destination_port,
      items: data.items,
      packaging: data.packaging,
      incoterm: data.incoterm,
      notes: data.notes || '',
      status: 'PENDING' as const,
      admin_notes: '',
    };

    let dbSaved = false;
    let dbError: string | null = null;

    // Insert into Supabase (service role preferred, fallback to anon insert allowed by RLS)
    const adminClient = createAdminSupabaseClient();
    const serverClient = adminClient ? null : await createServerSupabaseClient();
    const supabase = adminClient || serverClient;

    if (supabase) {
      const { error } = await supabase.from('orders').insert([orderRecord]);
      if (error) {
        dbError = error.message;
        console.error('Supabase insert error:', error.message);
      } else {
        dbSaved = true;
      }
    }

    // Dispatch emails & optional Twilio call concurrently
    const [emailStatus, callStatus] = await Promise.all([
      dispatchNewBookingEmails(orderRecord),
      triggerTwilioCallAlert(orderRecord),
    ]);

    return NextResponse.json({
      success: true,
      order_code: orderCode,
      status: 'PENDING',
      dbSaved,
      dbError,
      emailStatus,
      callStatus,
    });
  } catch (err: unknown) {
    console.error('Order booking error:', err);
    const message = err instanceof Error ? err.message : 'Failed to submit booking request';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
