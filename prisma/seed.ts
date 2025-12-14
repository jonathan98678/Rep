import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 10)
  
  const admin = await prisma.user.upsert({
    where: { email: "admin@villamosta.com" },
    update: {},
    create: {
      email: "admin@villamosta.com",
      password: hashedPassword,
      name: "Admin",
      role: "ADMIN",
    },
  })

  console.log("Created admin user:", admin.email)

  // Create sample review
  const review = await prisma.review.create({
    data: {
      author: "Sarah Johnson",
      country: "United Kingdom",
      rating: 5,
      text: "A beautiful traditional home in the heart of Mosta. The quiet interior was perfect, and the location made it easy to explore all of Malta. Highly recommended!",
      source: "DIRECT",
      approved: true,
    },
  })

  console.log("Created sample review")

  // Create default price rule
  const priceRule = await prisma.priceRule.create({
    data: {
      name: "Default Rate",
      startDate: new Date("2024-01-01"),
      endDate: new Date("2025-12-31"),
      pricePerNight: 80,
      minStay: 1,
      active: true,
    },
  })

  console.log("Created default price rule")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })


