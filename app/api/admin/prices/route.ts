import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  createAdminSupabaseClient,
  createServerSupabaseClient,
  getAuthorizedAdminEmail,
} from '@/lib/supabase/server';

const PriceUpdateSchema = z.object({
  product_id: z.string().min(1),
  spot_price_usd_mt: z.number().positive(),
  crop_status: z.string().min(1),
});

export async function PATCH(request: Request) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ success: false, error: 'Supabase not configured' }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.email?.toLowerCase() !== getAuthorizedAdminEmail()) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const json = await request.json();
  const parsed = PriceUpdateSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ success: false, error: 'Invalid price payload' }, { status: 400 });
  }

  const db = createAdminSupabaseClient() || supabase;
  const { data, error } = await db
    .from('dynamic_prices')
    .upsert(
      {
        product_id: parsed.data.product_id,
        spot_price_usd_mt: parsed.data.spot_price_usd_mt,
        crop_status: parsed.data.crop_status,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'product_id' }
    )
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, price: data });
}
