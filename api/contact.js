import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[char];
  });
}

export default {
  async fetch(request) {
    // Only accept POST requests
    if (request.method !== 'POST') {
      return Response.json(
        { error: 'Method not allowed.' },
        { status: 405 }
      );
    }

    try {
      const { name, email, message } = await request.json();

      // Validate required fields
      if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof message !== 'string'
      ) {
        return Response.json(
          { error: 'Please provide valid contact details.' },
          { status: 400 }
        );
      }

      const cleanName = name.trim();
      const cleanEmail = email.trim();
      const cleanMessage = message.trim();

      if (!cleanName || !cleanEmail || !cleanMessage) {
        return Response.json(
          { error: 'All fields are required.' },
          { status: 400 }
        );
      }

      if (
        cleanName.length > 100 ||
        cleanEmail.length > 254 ||
        cleanMessage.length > 5000
      ) {
        return Response.json(
          { error: 'One or more fields are too long.' },
          { status: 400 }
        );
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(cleanEmail)) {
        return Response.json(
          { error: 'Please enter a valid email address.' },
          { status: 400 }
        );
      }

      // Check server environment variables
      if (
        !process.env.RESEND_API_KEY ||
        !process.env.CONTACT_EMAIL ||
        !process.env.RESEND_FROM_EMAIL
      ) {
        console.error('Contact form environment variables are missing.');

        return Response.json(
          { error: 'Email service is not configured yet.' },
          { status: 500 }
        );
      }

      // Send the message using Resend
      const { data, error } = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL,
        to: [process.env.CONTACT_EMAIL],
        replyTo: cleanEmail,
        subject: `Portfolio Contact: ${cleanName}`,
        text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`,
        html: `
          <h2>New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
          <h3>Message:</h3>
          <p>${escapeHtml(cleanMessage).replace(/\n/g, '<br>')}</p>
        `,
      });

      if (error) {
        console.error('Resend error:', error);

        return Response.json(
          { error: 'Unable to send your message right now.' },
          { status: 502 }
        );
      }

      return Response.json(
        {
          success: true,
          message: 'Your message has been sent successfully.',
          id: data?.id,
        },
        { status: 200 }
      );
    } catch (error) {
      console.error('Contact API error:', error);

      return Response.json(
        { error: 'Something went wrong. Please try again.' },
        { status: 500 }
      );
    }
  },
};