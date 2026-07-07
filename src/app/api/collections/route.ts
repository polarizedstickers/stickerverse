import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const collections = await prisma.collection.findMany({
      orderBy: { createdAt: "desc" },
    })
    return NextResponse.json(collections)
  } catch {
    return NextResponse.json({ error: "Failed to fetch collections" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, description, imageUrl, price } = body

    if (!name || price === undefined) {
      return NextResponse.json({ error: "Name and price are required" }, { status: 400 })
    }

    const collection = await prisma.collection.create({
      data: {
        name,
        description: description || "",
        imageUrl: imageUrl || "",
        price: parseFloat(price),
      },
    })

    return NextResponse.json(collection, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Failed to create collection" }, { status: 500 })
  }
}
