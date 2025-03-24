// In app/api/send-email/route.ts

import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Initialize Resend with your API key
// Initialize Resend with error handling for missing API key
const resendApiKey = process.env.NEXT_PUBLIC_RESEND_API_KEY;
if (!resendApiKey) {
  console.error(
    "NEXT_PUBLIC_RESEND_API_KEY is not defined in environment variables"
  );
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

    // For testing: Send email only to your own address
    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev", // Use Resend's default sender for testing
      to: ["kumarsuneel162@gmail.com"], // Your verified email
      subject: "New Early Access Request (TEST)",
      html: `
     <style>
          .email-container {
            font-family: 'Alata', sans-serif;
            max-width: 600px;
            margin: 0 auto;
          }
          .email-heading {
            color: #3a5aff;
          }
          .email-subtitle { 
            fontsize: 16px;
            color: #888;
          }
          .email-table {
            width: 100%;
            border-collapse: collapse;
          }
          .email-cell { 
            font-size: 14px; 
            font-weight: 500;
            padding: 8px;
            border-bottom: 1px solid #1c1a26;
          }
          .label-cell {
            font-size: 14px;
            font-weight: bold;        
            color: #000403;
          }
        </style>
        <div class="email-container">
          <h2 class="email-heading">New Early Access Request (TEST)</h2>
          <p class="email-subtitle">This is a test email using Resend</p>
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
