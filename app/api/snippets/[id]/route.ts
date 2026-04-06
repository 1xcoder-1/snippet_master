import { NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { db } from "@/db"
import { snippets } from "@/db/schema"
import { eq, and } from "drizzle-orm"
import rateLimit from "@/lib/rate-limit"

const limiter = rateLimit({
  interval: 60 * 1000, 
  uniqueTokenPerInterval: 500,
})

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // @ts-ignore
    const userId = session.user.id as string
    const { id } = await context.params

    try {
      await limiter.check(30, userId)
    } catch {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 })
    }

    const body = await request.json()
    
    // Clean up body to exclude fields that shouldn't be updated or need special handling
    const { 
      id: _id, 
      userId: _userId, 
      createdAt: _createdAt, 
      updatedAt: _updatedAt,
      versions: _versions,
      expiresAt,
      ...updateFields 
    } = body

    const updateData: any = {
      ...updateFields,
      updatedAt: new Date().toISOString(),
    }

    // Convert expiresAt string back to Date if it exists
    if (expiresAt !== undefined) {
      updateData.expiresAt = expiresAt ? new Date(expiresAt) : null
    }

    const updatedSnippet = await db.update(snippets)
      .set(updateData)
      .where(and(eq(snippets.id, id), eq(snippets.userId, userId)))
      .returning()

    if (updatedSnippet.length === 0) {
      return NextResponse.json({ error: "Snippet not found or unauthorized" }, { status: 404 })
    }

    return NextResponse.json(updatedSnippet[0])
  } catch (error) {
    console.error("PUT Snippet Error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // @ts-ignore
    const userId = session.user.id as string
    const { id } = await context.params

    try {
      await limiter.check(30, userId)
    } catch {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 })
    }

    const deletedSnippet = await db.delete(snippets)
      .where(and(eq(snippets.id, id), eq(snippets.userId, userId)))
      .returning()

    if (deletedSnippet.length === 0) {
      return NextResponse.json({ error: "Snippet not found or unauthorized" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("DELETE Snippet Error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
