import { NextResponse } from "next/server";
import { calendar, calendarId } from "@/lib/google/utils";

/**
 * POST /api/calendar/create
 *
 * ! Deprecated Route
 *
 * This API route has been migrated to the Django backend.
 *
 * New endpoint:
 *    /api/chat/                → https://med-assist-ai-backend.onrender.com/api/chat/
 *    /api/calendar/available   → https://med-assist-ai-backend.onrender.com/api/calendar/available-slots/
 *    /api/calendar/create      → https://med-assist-ai-backend.onrender.com/api/calendar/create/
 *
 * This file remains for historical reference and should not be used in production.
 *
 */

export async function POST(req: Request) {
  try {
    const { name, email, slot } = await req.json();

    const event = {
      summary: `${name} - Demo Appointment`,
      location: "123 Demo St. AI City MA, 99999",
      description: `Booked by ${email}`,
      start: {
        dateTime: slot.start,
        timeZone: "America/Los_Angeles",
      },
      end: {
        dateTime: slot.end,
        timeZone: "America/Los_Angeles",
      },
    };

    const response = await calendar.events.insert({
      calendarId,
      requestBody: event,
    });

    return NextResponse.json({
      success: true,
      link: response.data.htmlLink,
    });
  } catch (error) {
    console.error("Error creating calendar event:", error);
    return NextResponse.json(
      { error: "Failed to create event" },
      { status: 500 }
    );
  }
}
