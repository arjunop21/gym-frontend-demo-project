import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const healthCheck = {
      uptime: process.uptime(),
      message: 'OK',
      timestamp: Date.now(),
      memoryUsage: process.memoryUsage(),
    };
    return NextResponse.json(healthCheck, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        message: 'Error',
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 503 }
    );
  }
}
