import { NextResponse } from "next/server";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const { email, source } = (await request.json()) as {
      email?: string;
      source?: string;
    };

    const normalizedEmail = email?.trim().toLowerCase();

    if (!normalizedEmail || !emailRegex.test(normalizedEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const token = process.env.AIRTABLE_TOKEN?.trim();
    const baseId = (process.env.AIRTABLE_BASE_ID ?? "app5CAgaJbsrgrNrN").trim();
    const tableName = (
      process.env.AIRTABLE_TABLE_NAME ?? "tblVdENKnSMJ61xBf"
    ).trim();
    const emailField = (
      process.env.AIRTABLE_EMAIL_FIELD ?? "fldlvEQmit9P6pMnq"
    ).trim();
    const sourceField = process.env.AIRTABLE_SOURCE_FIELD?.trim();
    const submittedAtField = process.env.AIRTABLE_SUBMITTED_AT_FIELD?.trim();

    if (!token) {
      return NextResponse.json(
        {
          error:
            "Waitlist is not configured yet. Set AIRTABLE_TOKEN.",
        },
        { status: 500 },
      );
    }

    const fields: Record<string, string> = {
      [emailField]: normalizedEmail,
    };

    if (source && sourceField) {
      fields[sourceField] = source;
    }

    if (submittedAtField) {
      fields[submittedAtField] = new Date().toISOString();
    }

    const airtableResponse = await fetch(
      `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          records: [{ fields }],
          typecast: true,
        }),
      },
    );

    if (!airtableResponse.ok) {
      const details = await airtableResponse.text();
      console.error("Airtable waitlist insert failed:", details);
      return NextResponse.json(
        { error: "Unable to add to waitlist right now." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      message: "Thanks. You are on the Rill waitlist.",
    });
  } catch (error) {
    console.error("Waitlist route error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
