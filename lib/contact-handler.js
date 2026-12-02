const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sendJson(res, status, body) {
  res.status(status).json(body);
}

function createContactHandler() {
  return async function contactHandler(req, res) {
    if (req.method !== 'POST') {
      res.set('Allow', 'POST');
      return sendJson(res, 405, { success: false, message: 'Method not allowed.' });
    }

    const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const errors = {};

    if (name.length < 2) errors.name = 'Please enter at least 2 characters.';
    else if (name.length > 80) errors.name = 'Name must be 80 characters or fewer.';

    if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.';
    else if (email.length > 254) errors.email = 'Email must be 254 characters or fewer.';

    if (message.length < 10) errors.message = 'Please enter at least 10 characters.';
    else if (message.length > 5000) errors.message = 'Message must be 5000 characters or fewer.';

    if (Object.keys(errors).length) {
      return sendJson(res, 400, { success: false, message: 'Please correct the highlighted fields.', errors });
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !supabaseServiceRoleKey) {
      console.error('Contact submission is not configured: Supabase environment variables are missing.');
      return sendJson(res, 503, { success: false, message: 'The contact form is temporarily unavailable. Please email me directly.' });
    }

    try {
      const response = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/contact_messages`, {
        method: 'POST',
        headers: {
          apikey: supabaseServiceRoleKey,
          Authorization: `Bearer ${supabaseServiceRoleKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({ name, email, message })
      });

      if (!response.ok) {
        // Avoid logging submitter data or provider response bodies.
        console.error('Supabase rejected contact message; status:', response.status);
        return sendJson(res, 502, { success: false, message: 'We could not send your message right now. Please try again later.' });
      }

      return sendJson(res, 201, { success: true, message: 'Thanks! Your message was received successfully.' });
    } catch (error) {
      console.error('Contact message persistence failed:', error && error.message ? error.message : 'unknown error');
      return sendJson(res, 502, { success: false, message: 'We could not send your message right now. Please try again later.' });
    }
  };
}

module.exports = { createContactHandler };
