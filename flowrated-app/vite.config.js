import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  // Custom middleware to handle API calls locally
  const apiCallHandler = async (req, res) => {
    if (req.url === '/api/call' && req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk.toString() });
      req.on('end', async () => {
        try {
          req.body = JSON.parse(body);

          res.status = (code) => { res.statusCode = code; return res; };
          res.json = (data) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(data)); return res; };

          const { name, phone } = req.body;
          // Use env directly instead of process.env
          const vapiKey = env.VAPI_PRIVATE_KEY || process.env.VAPI_PRIVATE_KEY;

          if (!vapiKey) {
            console.error('Missing VAPI_PRIVATE_KEY in env');
            res.status(500).json({ error: 'VAPI_PRIVATE_KEY missing in .env' });
            return;
          }

          const payload = {
            phoneNumberId: env.VAPI_PHONE_NUMBER_ID || process.env.VAPI_PHONE_NUMBER_ID,
            assistantId: env.VAPI_ASSISTANT_ID || process.env.VAPI_ASSISTANT_ID,
            customer: { number: phone, name: name },
            assistantOverrides: { variableValues: { name: name } }
          };

          const supabaseUrl = env.SUPABASE_URL || process.env.SUPABASE_URL;
          const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
          let supabase;
          if (supabaseUrl && supabaseKey) {
            const { createClient } = await import('@supabase/supabase-js');
            supabase = createClient(supabaseUrl, supabaseKey);
          }

          try {
            const response = await fetch('https://api.vapi.ai/call', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${vapiKey}`
              },
              body: JSON.stringify(payload)
            });

            const data = await response.json();
            if (!response.ok) {
              console.error('Vapi Error:', data);
              res.status(response.status).json(data);
            } else {
              // Log to Supabase if configured
              if (supabase) {
                await supabase.from('call_logs').insert({
                  call_id: data.id,
                  name: name,
                  phone: phone,
                  status: 'queued'
                });
              }
              res.status(201).json(data);
            }
          } catch (fetchError) {
            console.error('Fetch Error:', fetchError);
            if (supabase) {
              await supabase.from('error_logs').insert({
                source: 'api/call (local)',
                error_message: fetchError.message,
                details: { stack: fetchError.stack }
              });
            }
            res.status(500).json({ error: 'Failed to connect to Vapi', details: fetchError.message });
          }

        } catch (e) {
          console.error(e);
          res.statusCode = 500;
          res.end(JSON.stringify({ error: e.message }));
        }
      });
      return;
    }
  };

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'configure-server',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url === '/api/call') {
              apiCallHandler(req, res);
            } else {
              next();
            }
          });
        }
      }
    ],
    server: {
    },
  }
})
