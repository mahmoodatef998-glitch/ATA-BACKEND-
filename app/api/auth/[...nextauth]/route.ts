import { handlers } from "@/lib/auth";

// Use Node.js runtime (required for winston, bcryptjs, prisma)
export const runtime = 'nodejs';

export const { GET, POST } = handlers;

