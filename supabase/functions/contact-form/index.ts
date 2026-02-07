import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const formData: ContactFormData = await req.json();

    const { name, email, subject, message } = formData;

    if (!name || !email || !subject || !message) {
      return new Response(
        JSON.stringify({ error: "All fields are required" }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const { data: submission, error: dbError } = await supabase
      .from("contact_submissions")
      .insert([
        {
          name,
          email,
          subject,
          message,
          email_sent: false,
        },
      ])
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      return new Response(
        JSON.stringify({ error: "Failed to save submission" }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    let emailSent = false;
    const resendApiKey = Deno.env.get("RESEND_API_KEY");

    if (resendApiKey) {
      try {
        const notificationResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Signs From Heaven <noreply@signsfromheaven.org>",
            to: ["davidford@protonmail.com"],
            reply_to: email,
            subject: `Contact Form: ${subject}`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #d97706;">New Contact Form Submission</h2>
                <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
                  <p><strong>From:</strong> ${name}</p>
                  <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
                  <p><strong>Subject:</strong> ${subject}</p>
                </div>
                <div style="background: #ffffff; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
                  <p><strong>Message:</strong></p>
                  <p style="white-space: pre-wrap;">${message.replace(/\n/g, '<br>')}</p>
                </div>
                <p style="color: #6b7280; font-size: 12px; margin-top: 20px;">
                  This email was sent from the Signs From Heaven contact form.
                </p>
              </div>
            `,
          }),
        });

        const confirmationResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Signs From Heaven <noreply@signsfromheaven.org>",
            to: [email],
            subject: "MESSAGE RECEIVED - Signs From Heaven",
            html: `
              <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #1a1a2e; color: #e5e5e5; padding: 40px; border-radius: 8px;">
                <div style="text-align: center; margin-bottom: 30px;">
                  <h1 style="color: #d97706; margin: 0; font-size: 28px;">Signs From Heaven</h1>
                  <p style="color: #9ca3af; font-style: italic; margin-top: 8px;">Your Message Has Been Received</p>
                </div>

                <div style="background: #2d2d44; padding: 25px; border-radius: 8px; border-left: 4px solid #d97706;">
                  <p style="margin: 0 0 15px 0;">Dear ${name},</p>
                  <p style="margin: 0 0 15px 0; line-height: 1.7;">
                    Thank you for reaching out to Signs From Heaven. Your message regarding
                    <strong style="color: #d97706;">"${subject}"</strong> has been received.
                  </p>
                  <p style="margin: 0; line-height: 1.7;">
                    We appreciate you taking the time to contact us and will respond to your inquiry as soon as possible.
                  </p>
                </div>

                <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #3d3d5c; text-align: center;">
                  <p style="color: #9ca3af; font-size: 14px; margin: 0;">
                    "The heavens declare the glory of God; the skies proclaim the work of his hands."
                  </p>
                  <p style="color: #6b7280; font-size: 12px; margin-top: 5px;">- Psalm 19:1</p>
                </div>

                <div style="margin-top: 25px; text-align: center;">
                  <a href="https://signsfromheaven.org" style="color: #d97706; text-decoration: none; font-size: 14px;">
                    Visit SignsFromHeaven.org
                  </a>
                </div>

                <p style="color: #6b7280; font-size: 11px; margin-top: 30px; text-align: center;">
                  This is an automated confirmation. Please do not reply to this email.
                </p>
              </div>
            `,
          }),
        });

        if (notificationResponse.ok) {
          emailSent = true;
          await supabase
            .from("contact_submissions")
            .update({ email_sent: true })
            .eq("id", submission.id);
        } else {
          const errorData = await notificationResponse.text();
          console.error("Notification email failed:", errorData);
        }

        if (!confirmationResponse.ok) {
          const errorData = await confirmationResponse.text();
          console.error("Confirmation email failed:", errorData);
        }
      } catch (emailError) {
        console.error("Error sending email:", emailError);
      }
    } else {
      console.log("RESEND_API_KEY not configured. Email not sent.");
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "Your message has been received. We will respond soon!",
        emailSent,
      }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
