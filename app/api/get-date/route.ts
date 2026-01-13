import { NextResponse } from 'next/server';

// Store date information on the server - NOT visible to clients
const dateInfo = {
  day: "Wednesday",
  date: "January 14, 2026", // You can update this
  name: "Lounge Here",
  address: "9028 Garland Rd, Dallas, TX 75218", // Update with actual address
  arrival: "7:30 PM", // Update with actual time
  pickup: "7:00 PM", // Update with actual pickup time
  image: "/lounge-here.webp", // Path to image in public folder (e.g., /date-image.jpg, /date-image.png)
};

export async function GET() {
  return NextResponse.json({ dateInfo });
}

