"use client"

import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { FaChevronDown, FaPlus } from "react-icons/fa"
import Sidebar from "../components/Sidebar"
import DashboardHeader from "@/app/components/DashboardHeader"
import ProjectCard from "@/app/components/ProjectCard"
import { useProjects } from "../hooks/useProjects"

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { projects, loading, createProject } = useProjects()

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">Cargando...</div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-custom-gray-dark flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <DashboardHeader />
        <main className="flex-1 bg-custom-gray p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">All</h1>
            <div className="flex items-center text-slate-400">
              <span>Last viewed by me</span>
              <FaChevronDown className="w-4 h-4 ml-2" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-full flex items-center justify-center py-12">
                <div className="text-white">Cargando proyectos...</div>
              </div>
            ) : projects.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <div className="text-white text-lg mb-4">No tienes proyectos aún</div>
                <button
                  onClick={async () => {
                    try {
                      const newProject = await createProject({
                        title: "Mi Nuevo Proyecto",
                        description: "Un nuevo proyecto de tienda online"
                      })
                      router.push(`/editor?project=${newProject.id}`)
                    } catch (error) {
                      console.error("Error al crear proyecto:", error)
                    }
                  }}
                  className="bg-black hover:bg-custom-gray text-white px-6 py-3 transition-colors flex items-center gap-2 mx-auto"
                >
                  <FaPlus className="w-4 h-4" />
                  Crear tu primer proyecto
                </button>
              </div>
            ) : (
              projects.map((project) => (
                <ProjectCard 
                  key={project.id}
                  title={project.title}
                  subtitle={`Actualizado ${new Date(project.updatedAt).toLocaleDateString()}`}
                  description={project.description || "Sin descripción"}
                  status={project.isPublished ? "PUBLIC" : "DRAFT"}
                  initials={project.title.substring(0, 2).toUpperCase()}
                  onClick={() => router.push(`/editor?project=${project.id}`)}
                />
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
