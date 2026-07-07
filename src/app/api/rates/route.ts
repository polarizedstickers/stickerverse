import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const rates = await prisma.rate.findMany({
      orderBy: { createdAt: "desc" },
    })
    return NextResponse.json(rates)
  } catch {
    return NextResponse.json({ error: "Failed to fetch rates" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, price, description } = body

    if (!name || price === undefined) {
      return NextResponse.json({ error: "Name and price are required" }, { status: 400 })
    }

    const rate = await prisma.rate.create({
      data: {
        name,
        price: parseFloat(price),
        description: description || "",
      },
    })

    return NextResponse.json(rate, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Failed to create rate" }, { status: 500 })
  }
}
