import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";

interface EnquiryPayload {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  serviceRequired?: unknown;
  projectLocation?: unknown;
  projectBudget?: unknown;
  projectDescription?: unknown;
  sourcePage?: unknown;
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;

    const fullName = cleanText(body.fullName, 120);
    const email = cleanText(body.email, 160).toLowerCase();
    const phone = cleanText(body.phone, 40);
    const serviceRequired = cleanText(body.serviceRequired, 120);
    const projectLocation = cleanText(body.projectLocation, 160);
    const projectBudget = cleanText(body.projectBudget, 80);
    const projectDescription = cleanText(body.projectDescription, 3000);
    const sourcePage = cleanText(body.sourcePage, 120) || "/";

    const errors: Record<string, string> = {};

    if (fullName.length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 7) {
      errors.phone = "Please enter a valid phone number.";
    }
    if (!serviceRequired) {
      errors.serviceRequired = "Please select the required service.";
    }
    if (projectLocation.length < 2) {
      errors.projectLocation = "Please provide the project location.";
    }
    if (projectDescription.length < 10) {
      errors.projectDescription =
        "Please describe your project scope (at least 10 characters).";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Enquiry service is temporarily unavailable. Please call 0802 752 8211 or reach us directly via WhatsApp.",
        },
        { status: 503 }
      );
    }

    const { data, error } = await supabase
      .from("samanate_project_enquiries")
      .insert({
        full_name: fullName,
        email,
        phone,
        service_required: serviceRequired,
        project_location: projectLocation,
        project_budget: projectBudget || null,
        project_description: projectDescription,
        source_page: sourcePage,
        status: "new",
      })
      .select("id, created_at")
      .single();

    if (error || !data) {
      console.error("Supabase enquiry insert failed:", error);
      return NextResponse.json(
        {
          ok: false,
          message:
            "We could not record your enquiry right now. Please try again or reach us directly on 0802 752 8211 or WhatsApp.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId: data.id,
        createdAt: data.created_at,
        message:
          "Thank you. Your project enquiry has been logged with SAMANATE CONSTRUCTION LIMITED.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Enquiry endpoint error:", err);
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid request payload. Please try submitting the form again.",
      },
      { status: 400 }
    );
  }
}

export async function GET() {
  const configured = Boolean(
    (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL) &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  return NextResponse.json({
    service: "samanate-enquiry-api",
    configured,
  });
}
