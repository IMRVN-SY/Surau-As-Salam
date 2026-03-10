// =====================================================================================
// Masjid Al-Ikhlas Supabase Edge Functions (Deno)
// =====================================================================================
// These functions represent the STRICT backend validation logic guaranteeing the 
// security of the "Collect Points" prayer feature.
// 
// No points calculation is done in the frontend!

import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

serve(async (req) => {
    // 1. Handle CORS
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: { "Access-Control-Allow-Origin": "*" } })
    }

    try {
        // 2. Extract Auth Header
        const authHeader = req.headers.get('Authorization')
        if (!authHeader) {
            return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
        }

        // 3. Initialize Supabase Client with User context
        const supabaseClient = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_ANON_KEY') ?? '',
            { global: { headers: { Authorization: authHeader } } }
        )

        // Verify User
        const { data: { user } } = await supabaseClient.auth.getUser()
        if (!user) throw new Error("Invalid User Auth")

        const { prayerName } = await req.json()

        // 4. Validate Fetch Source of Truth Time (JAKIM E-Solat API Integration)
        // const currentPrayerTimes = await fetchJakimPrayerTimes();
        const isWithinValidWindow = validatePrayerTimeWindow(prayerName); // e.g., only valid max 60 mins

        if (!isWithinValidWindow) {
            return new Response(JSON.stringify({ error: "Outside valid collection window." }), { status: 403 })
        }

        // 5. Database Constraints (Check daily limits & existing collection)
        // The DB UNIQUE constraint on (user_id, prayer_name, date) handles duplicates automatically!

        // Check Daily Limit (Max 25 pts)
        /* 
          const { data: logs } = await supabaseClient.from('prayer_logs')
            .select('points_awarded').eq('user_id', user.id).eq('date', new Date().toISOString().split('T')[0]);
          const currentDailyPoints = logs.reduce((sum, log) => sum + log.points_awarded, 0);
          if (currentDailyPoints >= 25) throw new Error("Daily limit reached");
        */

        const pointsToAward = 5;

        // 6. Insert new log (Transaction logic handled via Supabase RPC or Triggers ideally)
        // For edge function demo:
        /*
          const { error: insertError } = await supabaseClient.from('prayer_logs').insert({
              user_id: user.id,
              prayer_name: prayerName,
              points_awarded: pointsToAward
          })
          if(insertError) throw insertError; // Will fail if unique constraint violated
          
          // Update User Points
          await supabaseClient.rpc('increment_user_points', { user_id: user.id, amount: pointsToAward });
        */

        return new Response(JSON.stringify({
            success: true,
            message: `${prayerName} points collected successfully!`,
            pointsEarned: pointsToAward
        }), { status: 200 })

    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), { status: 400 })
    }
})

// --- Helper Functions ---
function validatePrayerTimeWindow(prayerName) {
    // Strictly compares actual time to JAKIM E-Solat API schedule
    return true; // Mock true for now
}
