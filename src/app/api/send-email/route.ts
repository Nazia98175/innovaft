import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Initialize Resend with your API key
const resendApiKey = process.env.NEXT_PUBLIC_RESEND_API_KEY;
if (!resendApiKey) {
  console.error(
    "NEXT_PUBLIC_RESEND_API_KEY is not defined in environment variables"
  );
}

// Check for sender email in environment variables
const senderEmail =
  process.env.NEXT_PUBLIC_SENDER_EMAIL || "onboarding@resend.dev";
if (!process.env.NEXT_PUBLIC_SENDER_EMAIL) {
  console.warn(
    "NEXT_PUBLIC_SENDER_EMAIL is not defined in environment variables, using default"
  );
}

// Check for receiver email in environment variables
// Use type assertion to tell TypeScript this will be a string
const receiverEmail = process.env.NEXT_PUBLIC_RECEIVER_EMAIL as string;
if (!receiverEmail) {
  console.error(
    "NEXT_PUBLIC_RECEIVER_EMAIL is not defined in environment variables"
  );
  throw new Error("Receiver email is required");
}

const resend = new Resend(resendApiKey);

// Phone validation function
const isValidPhone = (phone: string): boolean => {
  // Remove all non-digit characters
  const digitsOnly = phone.replace(/\D/g, "");

  // Check if we have a reasonable number of digits (10-15 is standard)
  return digitsOnly.length >= 10 && digitsOnly.length <= 15;
};

export async function POST(request: NextRequest) {
  try {
    // Parse the request body
    const body = await request.json();
    const { fullName, phoneNumber, message } = body;

    // Validate required fields
    if (!fullName || !phoneNumber) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate phone number
    if (!isValidPhone(phoneNumber)) {
      return NextResponse.json(
        { error: "Invalid phone number format" },
        { status: 400 }
      );
    }

    // Get your website's domain for absolute logo URL
    const domain =
      process.env.NEXT_PUBLIC_WEBSITE_URL || "https://innovaft.com";
    const logoUrl = `${domain}/images/logo.png`;

    // For testing: Send email only to your own address
    const { data, error } = await resend.emails.send({
      from: senderEmail, // This is now guaranteed to be a string
      to: [receiverEmail], // Your verified email
      subject: "New Early Access Request",
      html: `
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Alata&family=Inter:wght@400;500;600;700&display=swap');
          
          .email-container {
            font-family: 'Inter', sans-serif;
            max-width: 600px;
            margin: 0 auto;
            padding: 30px;
            background-color: #ffffff;
            border-radius: 10px;
          }
          
          .logo-container {
            text-align: center;
            margin-bottom: 30px;
          }
          
          .logo {
            max-width: 180px;
            filter: drop-shadow(0px 2px 6px rgba(0, 0, 0, 0.15));
          }
          
          .email-heading {
            color: #3a5aff;
            font-family: 'Alata', sans-serif;
            font-size: 24px;
            text-align: center;
            margin-bottom: 15px;
          }
          
          .email-subtitle {
            font-size: 16px;
            color: #666;
            text-align: center;
            margin-bottom: 30px;
          }
          
          .email-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
            background-color: #f9f9f9;
            border-radius: 8px;
            overflow: hidden;
          }
          
          .email-cell {
            font-size: 15px;
            padding: 12px 15px;
            border-bottom: 1px solid #eaeaea;
          }
          
          .label-cell {
            font-weight: 600;
            color: #333;
            width: 120px;
            background-color: #f5f5f5;
          }
          
          .footer {
            text-align: center;
            font-size: 14px;
            color: #888;
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid #eaeaea;
          }
          
          .team-signature {
            font-weight: 600;
            color: #3a5aff;
          }
        </style>
        
        <div class="email-container">
          <div class="logo-container">
            <img src="${logoUrl}" alt="Innovaft Logo" class="logo">
          </div>
          
          <h2 class="email-heading">New Early Access Request</h2>
          <p class="email-subtitle">A new user has requested early access to our platform.</p>
          
          <table class="email-table">
            <tr>
              <td class="email-cell label-cell">Full Name:</td>
              <td class="email-cell">${fullName}</td>
            </tr>
            <tr>
              <td class="email-cell label-cell">Phone:</td>
              <td class="email-cell">${phoneNumber}</td>
            </tr>
            <tr>
              <td class="email-cell label-cell">Message:</td>
              <td class="email-cell">${message || "No message provided"}</td>
            </tr>
          </table>
          
          <div class="footer">
            <p>This request was submitted through the early access form on our website.</p>
            <p>Please respond to this inquiry within 24 hours.</p>
            <p class="team-signature">— Team Innovaft</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: error.message || "Failed to send email" },
      { status: 500 }
    );
  }
}
