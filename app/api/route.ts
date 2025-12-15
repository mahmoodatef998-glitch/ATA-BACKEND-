// This file sets Node.js runtime for all API routes
// Required for winston, bcryptjs, prisma which need Node.js APIs

export const runtime = 'nodejs';

// Export empty handlers to make this a valid route file
export async function GET() {
  return new Response('API Routes use Node.js runtime', { status: 200 });
}

