import supabase from '../lib/supabase.js';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    const body = req.body;

    // Filter for End-of-Call-Report
    if (body.message?.type === 'end-of-call-report') {
        const callId = body.message.call.id;
        const transcript = body.message.transcript || body.message.summary; // Adjust based on actual payload structure
        const status = body.message.endedReason || 'completed';
        const summary = body.message.summary || '';

        console.log(`Received end-of-call report for ${callId}`);

        if (supabase) {
            try {
                const { error } = await supabase
                    .from('call_logs')
                    .update({
                        transcript: transcript,
                        status: status,
                        summary: summary
                    })
                    .eq('call_id', callId);

                if (error) throw error;
                console.log('Updated call log in Supabase');

            } catch (err) {
                console.error('Failed to update call log:', err);
                await supabase.from('error_logs').insert({
                    source: 'api/webhook',
                    error_message: 'Failed to update transcript',
                    details: { error: err.message, callId }
                });
            }
        }
    }

    return res.status(200).json({ received: true });
}
