"use client"

import { useState, useEffect } from "react"

interface Project {
  id: string
  title: string
  description?: string
  content?: string
  settings?: any
  isPublished: boolean
  createdAt: string
  updatedAt: string
  userId: string
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProjects = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/projects")
      
      if (!response.ok) {
        throw new Error("Error al cargar proyectos")
      }
      
      const data = await response.json()
      setProjects(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido")
    } finally {
      setLoading(false)
    }
  }

  const createProject = async (projectData: {
    title: string
    description?: string
    content?: string
    settings?: any
  }) => {
    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(projectData),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: "Error desconocido" }))
        console.error("Error response:", errorData)
        throw new Error(errorData.error || `Error ${response.status}: ${response.statusText}`)
      }

      const newProject = await response.json()
      setProjects(prev => [newProject, ...prev])
      return newProject
    } catch (err) {
      console.error("Error completo:", err)
      setError(err instanceof Error ? err.message : "Error desconocido")
      throw err
    }
  }

  const updateProject = async (id: string, projectData: Partial<Project>) => {
    try {
      const response = await fetch(`/api/projects/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(projectData),
      })

      if (!response.ok) {
        throw new Error("Error al actualizar proyecto")
      }

      const updatedProject = await response.json()
      setProjects(prev => 
        prev.map(project => 
          project.id === id ? updatedProject : project
        )
      )
      return updatedProject
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido")
      throw err
    }
  }

  const deleteProject = async (id: string) => {
    try {
      const response = await fetch(`/api/projects/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Error al eliminar proyecto")
      }

      setProjects(prev => prev.filter(project => project.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido")
      throw err
    }
  }

  useEffect(() => {
    fetchProjects()
  }, [])

  return {
    projects,
    loading,
    error,
    createProject,
    updateProject,
    deleteProject,
    refetch: fetchProjects
  }
}
