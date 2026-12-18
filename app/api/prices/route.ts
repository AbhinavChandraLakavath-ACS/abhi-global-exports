import { NextResponse } from 'next/server';
import { chillies } from '@/data/chillies';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET() {
  const defaults = chillies.map((c) => ({
    product_id: c.id,
    spot_price_usd_mt: c.defaultSpotUsdMt,
    crop_status: c.cropStatus,
    updated_at: null as string | null,
  }));

  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ source: 'defaults', prices: defaults });
    }

    const { data, error } = await supabase.from('dynamic_prices').select('*');
    if (error || !data || data.length === 0) {
      return NextResponse.json({ source: 'defaults', prices: defaults });
    }

    const merged = defaults.map((def) => {
      const found = (data as Array<{ product_id: string; spot_price_usd_mt: number | string; crop_status: string; updated_at: string | null }>).find(
        (row) => row.product_id === def.product_id
      );
      return found
        ? {
            product_id: found.product_id,
            spot_price_usd_mt: Number(found.spot_price_usd_mt),
            crop_status: found.crop_status,
            updated_at: found.updated_at,
          }
        : def;
    });

    return NextResponse.json({ source: 'supabase', prices: merged });
  } catch {
    return NextResponse.json({ source: 'defaults', prices: defaults });
  }
}
