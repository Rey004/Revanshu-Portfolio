import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("https://github.com/users/Rey004/contributions", {
      headers: {
        "User-Agent": "Revanshu-Portfolio",
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch contributions" }, { status: 502 });
    }

    const html = await res.text();

    // Extract total contributions count if present
    const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
    const total = totalMatch ? totalMatch[1] : null;

    // Extract all day cells: data-date="YYYY-MM-DD" ... data-level="0..4"
    const dayRegex = /data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="(\d)"/g;
    const days = [];
    let match;
    while ((match = dayRegex.exec(html)) !== null) {
      days.push({
        date: match[1],
        level: Number(match[2]),
      });
    }

    // Sort chronologically just in case
    days.sort((a, b) => a.date.localeCompare(b.date));

    return NextResponse.json({ total, days });
  } catch {
    return NextResponse.json({ error: "Error fetching contributions" }, { status: 500 });
  }
}
