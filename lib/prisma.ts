// lib/prisma.ts

//import { PrismaClient } from '@prisma/client'
import { PrismaClient } from './generated/prisma'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaPg } from '@prisma/adapter-pg'
// 1. Extend the global object with the Prisma Client type (for development)
const globalForPrisma = global as unknown as { prisma: PrismaClient }

//const adapter = new PrismaBetterSqlite3({url: process.env.DATABASE_URL || 'file:./dev.db'})
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
// 2. Use the existing instance, or create a new one if none exists
export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter,
    log: ['query'], // Useful for seeing the SQL queries being executed
  })

// 3. In development, save the instance globally to prevent hot-reloads from creating new connections
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma