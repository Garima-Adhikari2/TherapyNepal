import { NextResponse } from "next/server"
import { google } from "googleapis"

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    })

    const sheets = google.sheets({ version: "v4", auth })

    // Get current row count to generate next id
    const existing = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: "resources!A:A",
    })
    const rows = existing.data.values ?? []
    const nextId = rows.length // header is row 1, so length = next id

    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: "resources!A:L",
      valueInputOption: "RAW",
      requestBody: {
        values: [[
          nextId,
          body.category,
          body.name,
          body.type,
          body.description,
          body.contact,
          body.location,
          body.address,
          body.website ?? "",
          body.qualifications ?? "",
          body.workplace ?? "",
          body.source ?? "Self-submitted",
        ]],
      },
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("Submit error:", err)
    return NextResponse.json({ error: "Submission failed" }, { status: 500 })
  }
}