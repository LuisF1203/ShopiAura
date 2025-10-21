import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"

export async function POST(request: NextRequest) {
  // En una implementación real, aquí invalidarías la sesión
  // Para esta implementación simple, solo redirigimos
  return NextResponse.json({ success: true })
}
