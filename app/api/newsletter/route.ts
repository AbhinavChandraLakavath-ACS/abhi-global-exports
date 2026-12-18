import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createAdminSupabaseClient, createServerSupabaseClient } from '@/lib/supabase/server';

const NewsletterSchema = z.object({
  email: z.string().email('Please provide a valid email address'),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = NewsletterSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid email' },
        { status: 400 }
      );
    }

    const adminClient = createAdminSupabaseClient();
    const serverClient = adminClient ? null : await createServerSupabaseClient();
    const supabase = adminClient || serverClient;

    let dbSaved = false;
    if (supabase) {
      const { error } = await supabase
        .from('newsletter_subscribers')
        .upsert([{ email: parsed.data.email.toLowerCase() }], { onConflict: 'email' });
      if (!error) dbSaved = true;
    }

    return NextResponse.json({ success: true, dbSaved });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
