import { NextRequest, NextResponse } from "next/server"
import { getToken } from "next-auth/jwt"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

// GET - Obtener todos los proyectos del usuario
export async function GET(request: NextRequest) {
  try {
    const token = await getToken({ req: request })
    
    if (!token?.id) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    const projects = await prisma.project.findMany({
      where: {
        userId: token.id as string
      },
      orderBy: {
        updatedAt: "desc"
      }
    })

    return NextResponse.json(projects)
  } catch (error) {
    console.error("Error al obtener proyectos:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}

// POST - Crear un nuevo proyecto
export async function POST(request: NextRequest) {
  try {
    const token = await getToken({ req: request })
    
    if (!token?.id) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    const body = await request.json()
    const { title, description, content, settings } = body

    if (!title) {
      return NextResponse.json({ error: "El título es requerido" }, { status: 400 })
    }

    const project = await prisma.project.create({
      data: {
        title,
        description,
        content,
        settings,
        userId: token.id as string
      }
    })

    return NextResponse.json(project)
  } catch (error) {
    console.error("Error al crear proyecto:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
