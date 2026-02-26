import { NextResponse } from "next/server"
import { getResources } from "@/lib/sheets"

export async function GET() {
  try {
    const resources = await getResources()
    return NextResponse.json(resources)
  } catch (err) {
    console.error("Failed to fetch resources:", err)
    return NextResponse.json({ error: "Failed to load resources" }, { status: 500 })
  }
}