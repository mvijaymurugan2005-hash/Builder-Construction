import { NextResponse, type NextRequest } from "next/server";
import { enquirySchema } from "@/lib/validations/enquiry";
import {
  createServerSupabaseClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";
import { checkRateLimit } from "@/lib/utils/rate-limit";

export async function POST(request: NextRequest) {
  try {
    // 1. Sliding-window rate limiting per IP
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const rate = checkRateLimit(`enquiry:${ip}`, 5, 10 * 60 * 1000);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many enquiry submissions. Please try again in ${Math.ceil(
            rate.retryAfterSeconds / 60
          )} minute(s).`,
        },
        { status: 429 }
      );
    }

    // 2. Parse & validate payload with Zod
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      const flat = parsed.error.flatten();
      const fieldErrors: Record<string, string> = {};
      for (const [key, messages] of Object.entries(flat.fieldErrors)) {
        if (messages && messages.length > 0) {
          fieldErrors[key] = messages[0];
        }
      }

      // Silently accept honeypot triggers so bots don't retry
      if (fieldErrors.website) {
        return NextResponse.json(
          {
            success: true,
            message:
              "Thank you. Your confidential enquiry has been received by our advisory desk.",
          },
          { status: 201 }
        );
      }

      return NextResponse.json(
        {
          error: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // 3. Ensure Supabase is configured
    if (!isSupabaseServerConfigured()) {
      return NextResponse.json(
        {
          error:
            "Enquiry database is not connected yet. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.",
        },
        { status: 503 }
      );
    }

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Unable to connect to database service." },
        { status: 503 }
      );
    }

    const {
      full_name,
      phone,
      email,
      service_id,
      service_name,
      subject,
      message,
    } = parsed.data;

    // 4. Insert securely (RLS enforces status='new' and admin_notes='')
    const { error } = await supabase.from("enquiries").insert({
      full_name,
      phone,
      email,
      service_id: service_id || null,
      service_name: service_name || null,
      subject,
      message,
      status: "new",
      admin_notes: "",
    });

    if (error) {
      console.error("[POST /api/enquiries] Database insert error:", error.message);
      return NextResponse.json(
        {
          error:
            "We could not record your enquiry at this moment. Please try again shortly.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you. Your confidential enquiry has been received and will be reviewed promptly by our advisory desk.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/enquiries] Unexpected error:", err);
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
