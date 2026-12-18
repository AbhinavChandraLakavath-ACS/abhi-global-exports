import { NextResponse } from 'next/server';
import {
  createAdminSupabaseClient,
  createServerSupabaseClient,
  getAuthorizedAdminEmail,
} from '@/lib/supabase/server';

async function verifyAdmin() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase not configured', status: 503 };
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || user.email?.toLowerCase() !== getAuthorizedAdminEmail()) {
    return { error: 'Unauthorized', status: 401 };
  }
  return { supabase, user };
}

export async function GET() {
  const auth = await verifyAdmin();
  if ('error' in auth) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  const db = createAdminSupabaseClient() || auth.supabase;
  const { data, error } = await db
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, orders: data || [] });
}
