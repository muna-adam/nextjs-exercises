import { NextRequest, NextResponse } from 'next/server';

interface RouteContext {
  params: Promise<{
    username: string;
  }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const { username } = await context.params;

  return NextResponse.json({
    username: username,
  });
}
