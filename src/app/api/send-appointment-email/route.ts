import { NextResponse } from "next/server";
import emailjs from "@emailjs/browser";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      userEmail,
      doctorName,
      appointmentDate,
      appointmentTime,
      appointmentType,
      duration,
      price,
    } = body;

    // Validate required fields
    if (!userEmail || !doctorName || !appointmentDate || !appointmentTime) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Prepare template parameters for EmailJS
    const templateParams = {
      to_email: userEmail,
      doctor_name: doctorName,
      appointment_date: appointmentDate,
      appointment_time: appointmentTime,
      appointment_type: appointmentType || "N/A",
      duration: duration || "N/A",
      price: price ? `$${price}` : "N/A",
    };

    // Send email using EmailJS
    const response = await emailjs.send(
      process.env.EMAILJS_SERVICE_ID!,   // your service ID
      process.env.EMAILJS_TEMPLATE_ID!,  // your template ID
      templateParams,
      process.env.EMAILJS_PUBLIC_KEY!    // your public key
    );

    if (response.status === 200) {
      return NextResponse.json(
        { message: "Email sent successfully", response },
        { status: 200 }
      );
    } else {
      console.error("EmailJS response error:", response);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
