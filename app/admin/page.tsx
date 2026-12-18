import { redirect } from 'next/navigation';
import {
  createAdminSupabaseClient,
  createServerSupabaseClient,
  getAuthorizedAdminEmail,
} from '@/lib/supabase/server';
import { chillies } from '@/data/chillies';
import AdminPortalClient, { type AdminOrderRow, type AdminPriceRow } from '@/components/admin/AdminPortalClient';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    redirect('/admin/login?error=supabase_unconfigured');
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const authorizedEmail = getAuthorizedAdminEmail();
  if (!user || user.email?.toLowerCase() !== authorizedEmail) {
    redirect('/admin/login');
  }

  const db = createAdminSupabaseClient() || supabase;

  const [ordersRes, pricesRes] = await Promise.all([
    db.from('orders').select('*').order('created_at', { ascending: false }),
    db.from('dynamic_prices').select('*'),
  ]);

  const initialOrders: AdminOrderRow[] = (ordersRes.data || []) as AdminOrderRow[];
  const priceMap = new Map<string, AdminPriceRow>();
  (pricesRes.data || []).forEach((p: { product_id: string; spot_price_usd_mt: number | string; crop_status: string; updated_at: string | null }) => {
    priceMap.set(p.product_id, {
      product_id: p.product_id,
      spot_price_usd_mt: Number(p.spot_price_usd_mt),
      crop_status: p.crop_status,
      updated_at: p.updated_at,
    });
  });

  const initialPrices: AdminPriceRow[] = chillies.map((c) => {
    const existing = priceMap.get(c.id);
    return (
      existing || {
        product_id: c.id,
        spot_price_usd_mt: c.defaultSpotUsdMt,
        crop_status: c.cropStatus,
        updated_at: null,
      }
    );
  });

  return (
    <AdminPortalClient
      adminEmail={user.email || authorizedEmail}
      initialOrders={initialOrders}
      initialPrices={initialPrices}
    />
  );
}
