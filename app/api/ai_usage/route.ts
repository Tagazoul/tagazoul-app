import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma'; 

const DAILY_REQUEST_LIMIT = 5;

export async function GET(request: Request) {
  try {
    const clientId = "anonymous"; // Could be replaced with user ID if authentication is implemented
    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));
    const endOfDay = new Date(today.setHours(23, 59, 59, 999));

    // Count today's requests from this client
    const todayRequests = await prisma.aIRequest.count({
      where: {
        clientId,
        requestDate: {
          gte: startOfDay,
          lte: endOfDay
        }
      }
    });

    const remainingRequests = Math.max(0, DAILY_REQUEST_LIMIT - todayRequests);

    return NextResponse.json({
      used: todayRequests,
      limit: DAILY_REQUEST_LIMIT,
      remaining: remainingRequests
    });
  } catch (error) {
    console.error("Error fetching AI usage:", error);
    return NextResponse.json({ error: "Failed to fetch usage data" }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
