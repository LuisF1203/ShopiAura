import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function createUser() {
  try {
    const hashedPassword = await bcrypt.hash("password123", 12)
    
    const user = await prisma.user.create({
      data: {
        email: "admin@shopiaura.com",
        password: hashedPassword,
      },
    })

    console.log("Usuario creado:", user)
  } catch (error) {
    console.error("Error creando usuario:", error)
  } finally {
    await prisma.$disconnect()
  }
}

createUser()
