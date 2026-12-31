import { portfolioData } from "@/data/portfolio";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;

    const name = body.name?.trim().slice(0, 100) ?? "";
    const email = body.email?.trim().slice(0, 160) ?? "";
    const subject =
      body.subject?.trim().slice(0, 140) || "Portfolio Inquiry";
    const message = body.message?.trim().slice(0, 4000) ?? "";

    if (
      name.length < 2 ||
      !/^[a-zA-Z\s.'-]+$/.test(name) ||
      (name.match(/[a-zA-Z]/g)?.length ?? 0) < 2
    ) {
      return Response.json(
        {
          error:
            "Please enter a valid name using letters (at least 2 letters, no numbers).",
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) {
      return Response.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10 || !/[a-zA-Z]{2,}/.test(message)) {
      return Response.json(
        {
          error:
            "Please enter a meaningful message (at least 10 characters with words).",
        },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail =
      process.env.CONTACT_TO_EMAIL || portfolioData.personal.email;

    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Kanisha Portfolio <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
          html: `
            <div style="font-family:system-ui,sans-serif;line-height:1.6;color:#111;">
              <h2 style="margin:0 0 12px;">New Portfolio Message</h2>
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
              <hr style="border:none;border-top:1px solid #e5e5e5;margin:16px 0;" />
              <p style="white-space:pre-wrap;">${escapeHtml(message)}</p>
            </div>
          `,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("[Resend Error]", resendRes.status, errText);
        return Response.json(
          { error: "Could not deliver email right now. Please try again." },
          { status: 502 }
        );
      }
    } else {
      console.info("[Portfolio Contact - Local Preview]", {
        name,
        email,
        subject,
        messageLength: message.length,
      });
    }

    return Response.json({
      success: true,
      message: "Thanks for reaching out! Your message has been received.",
    });
  } catch {
    return Response.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
