/**
 * RSVP Service Layer
 * ---------------------------------------------------------------------------
 * Currently runs in transparent DEMO MODE (frontend validation only, no database write).
 *
 * When ready to connect Supabase:
 * 1. Install `@supabase/supabase-js`
 * 2. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to `.env` (never commit `.env`!)
 * 3. Replace the body of `submitRsvp` with:
 *
 *    const { data, error } = await supabase
 *      .from('rsvp_responses')
 *      .insert([{
 *        guest_name: payload.name,
 *        phone: payload.phone,
 *        attendance: payload.attendance,
 *        guest_count: payload.attendance === 'attending' ? payload.guests : 0,
 *        message: payload.message,
 *      }])
 *      .select()
 *      .single();
 *
 *    if (error) throw error;
 *    return { persisted: true, referenceId: data.id, submittedAt: data.created_at, payload };
 */

export async function submitRsvp(payload) {
  // Simulate a gentle network cadence for the polished preview experience
  await new Promise((resolve) => setTimeout(resolve, 650));

  const referenceCode = `DEMO-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

  return {
    persisted: false,
    mode: 'demo',
    referenceId: referenceCode,
    submittedAt: new Date().toISOString(),
    payload,
  };
}
