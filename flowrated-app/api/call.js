import supabase from '../lib/supabase.js';

export default async function handler(req, res) {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    const { name, phone } = req.body || {};

    if (!name || !phone) {
        return res.status(400).json({ error: 'Missing name or phone number' });
    }

    const vapiKey = process.env.VAPI_PRIVATE_KEY;
    if (!vapiKey) {
        if (supabase) {
            await supabase.from('error_logs').insert({
                source: 'api/call',
                error_message: 'Server Configuration Error: VAPI_PRIVATE_KEY is missing'
            });
        }
        return res.status(500).json({ error: 'Server Configuration Error: VAPI_PRIVATE_KEY is missing' });
    }

    try {
        const payload = {
            phoneNumberId: "cb1c689c-fc89-42ff-a9b9-f60a5888b577",
            assistantId: "8a93ec3e-b906-40ae-be70-34540016d648",
            customer: {
                number: phone,
                name: name
            },
            assistantOverrides: {
                variableValues: {
                    name: name
                }
            }
        };

        const response = await fetch('https://api.vapi.ai/call', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${vapiKey}`
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Vapi API responded with ${response.status}: ${errorText}`);
        }

        const data = await response.json();

        // Log successful call initiation
        if (supabase) {
            await supabase.from('call_logs').insert({
                call_id: data.id,
                name: name,
                phone: phone,
                status: 'queued'
            });
        }

        return res.status(201).json(data);

    } catch (error) {
        console.error('Vapi Call Error:', error);

        if (supabase) {
            await supabase.from('error_logs').insert({
                source: 'api/call',
                error_message: error.message,
                details: { stack: error.stack }
            });
        }

        return res.status(500).json({ error: 'Failed to initiate call', details: error.message });
    }
}
