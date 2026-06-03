import { db } from '@/lib/db'
import { user } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'

function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex')
}

export async function POST(req: NextRequest) {
  const path = req.nextUrl.pathname
  const body = await req.json()

  // Sign up endpoint
  if (path.includes('/auth/signup')) {
    const { email, password, name } = body

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password required' }, { status: 400 })
    }

    // Check if user exists
    const existing = await db.select().from(user).where(eq(user.email, email)).limit(1)
    if (existing.length > 0) {
      return NextResponse.json({ message: 'User already exists' }, { status: 400 })
    }

    const userId = crypto.randomUUID()
    const hashedPassword = hashPassword(password)

    try {
      await db.insert(user).values({
        id: userId,
        email,
        name: name || email.split('@')[0],
        emailVerified: true,
        role: 'viewer',
      })

      const token = crypto.randomUUID()
      return NextResponse.json({
        user: {
          id: userId,
          email,
          name: name || email.split('@')[0],
          role: 'viewer',
        },
        token,
      })
    } catch (error) {
      return NextResponse.json({ message: 'Failed to create user' }, { status: 500 })
    }
  }

  // Sign in endpoint
  if (path.includes('/auth/signin')) {
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password required' }, { status: 400 })
    }

    const users = await db.select().from(user).where(eq(user.email, email)).limit(1)
    if (users.length === 0) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 })
    }

    const u = users[0]
    // Note: In production, implement proper password verification with bcrypt
    const token = crypto.randomUUID()

    return NextResponse.json({
      user: {
        id: u.id,
        email: u.email,
        name: u.name,
        role: u.role,
      },
      token,
    })
  }

  return NextResponse.json({ message: 'Not found' }, { status: 404 })
}
