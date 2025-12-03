export default async function handler(req, res) {
    // Enable CORS for the function itself if needed (though same-origin usually suffices)
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    const n8nUrl = process.env.VITE_N8N_WEBHOOK_URL;

    if (!n8nUrl) {
        return res.status(500).json({ error: 'Server Configuration Error: VITE_N8N_WEBHOOK_URL is missing' });
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    try {
        const response = await fetch(n8nUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(req.body),
        });

        // Handle non-JSON responses from n8n if necessary, but assuming JSON for now
        const responseText = await response.text();
        let data;
        try {
            data = JSON.parse(responseText);
        } catch (e) {
            data = { message: responseText };
        }

        return res.status(response.status).json(data);

    } catch (error) {
        console.error('Proxy Error:', error);
        return res.status(500).json({ error: 'Failed to connect to n8n webhook', details: error.message });
    }
}
