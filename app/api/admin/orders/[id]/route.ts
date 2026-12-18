import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  createAdminSupabaseClient,
  createServerSupabaseClient,
  getAuthorizedAdminEmail,
} from '@/lib/supabase/server';
import { dispatchAdminDecisionEmail } from '@/lib/notifications';

const PatchOrderSchema = z.object({
  status: z.enum(['PENDING', 'ACCEPTED', 'DECLINED']),
  admin_notes: z.string().optional().default(''),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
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
  const parsed = PatchOrderSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ success: false, error: 'Invalid status update' }, { status: 400 });
  }

  const db = createAdminSupabaseClient() || supabase;
  const { data: updatedOrder, error } = await db
    .from('orders')
    .update({
      status: parsed.data.status,
      admin_notes: parsed.data.admin_notes,
    })
    .eq('id', id)
    .select('*')
    .single();

  if (error || !updatedOrder) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Order not found' },
      { status: 404 }
    );
  }

  let emailResult = null;
  if (parsed.data.status === 'ACCEPTED' || parsed.data.status === 'DECLINED') {
    emailResult = await dispatchAdminDecisionEmail(updatedOrder, parsed.data.status);
  }

  return NextResponse.json({
    success: true,
    order: updatedOrder,
    emailResult,
  });
}
