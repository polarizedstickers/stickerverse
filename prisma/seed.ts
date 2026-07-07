import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  const existing = await prisma.admin.findFirst()
  if (existing) {
    console.log("Admin already exists, skipping seed.")
    return
  }

  const hashedPassword = await bcrypt.hash("admin123", 12)

  await prisma.admin.create({
    data: {
      email: "admin@stickershop.com",
      password: hashedPassword,
      name: "Admin",
    },
  })

  await prisma.rate.createMany({
    data: [
      { name: "Small (2-3 inches)", price: 3.99, description: "Perfect for laptops, water bottles" },
      { name: "Medium (4-5 inches)", price: 5.99, description: "Great for notebooks, phone cases" },
      { name: "Large (6-8 inches)", price: 8.99, description: "Ideal for car bumpers, walls" },
      { name: "XL (9+ inches)", price: 12.99, description: "Large format stickers" },
    ],
  })

  await prisma.collection.create({
    data: {
      name: "Aesthetic Vibes",
      description: "Dreamy aesthetic stickers with pastel colors and retro vibes",
      price: 4.99,
      imageUrl: "",
    },
  })

  await prisma.collection.create({
    data: {
      name: "Street Art",
      description: "Bold graffiti-style stickers for urban vibes",
      price: 5.99,
      imageUrl: "",
    },
  })

  console.log("Seed completed!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
