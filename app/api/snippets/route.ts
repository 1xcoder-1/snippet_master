import { NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { db } from "@/db"
import { snippets } from "@/db/schema"
import { eq } from "drizzle-orm"
import rateLimit from "@/lib/rate-limit"

const limiter = rateLimit({
  interval: 60 * 1000, // 60 seconds
  uniqueTokenPerInterval: 500, // Max 500 users per second
})

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Since we map token.id to session.user.id in authOptions
    // @ts-ignore
    const userId = session.user.id as string

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized (missing id)" }, { status: 401 })
    }

    try {
      await limiter.check(50, userId) // 50 requests per minute per user for GET
    } catch {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 })
    }

    const userSnippets = await db.select().from(snippets).where(eq(snippets.userId, userId))
    return NextResponse.json(userSnippets)
  } catch (error) {
    console.error("GET Snippets Error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // @ts-ignore
    const userId = session.user.id as string

    try {
      await limiter.check(15, userId) // 15 snippet creations per minute per user
    } catch {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 })
    }

    const body = await request.json()

    const newSnippet = await db.insert(snippets).values({
      userId,
      title: body.title,
      description: body.description || "",
      code: body.code || "",
      language: body.language || "javascript",
      tags: body.tags || [],
      category: body.category || "Uncategorized",
      visibility: body.visibility || "private",
      expiresAt: body.expiresAt ? new Date(body.expiresAt) : null,
      includeStyling: body.includeStyling !== undefined ? body.includeStyling : "true",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }).returning()

    return NextResponse.json(newSnippet[0])
  } catch (error) {
    console.error("POST Snippets Error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
