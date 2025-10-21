"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { FaChevronDown, FaSearch, FaUsers } from "react-icons/fa"
import { useProjects } from "../hooks/useProjects"

export default function DashboardHeader() {
  const { data: session } = useSession()
  const router = useRouter()
  const { createProject } = useProjects()

  const handleNewProject = async () => {
    try {
      const newProject = await createProject({
        title: "Mi Nuevo Proyecto",
        description: "Un nuevo proyecto de tienda online"
      })
      router.push(`/editor?project=${newProject.id}`)
    } catch (error) {
      console.error("Error al crear proyecto:", error)
    }
  }

  return (
    <header className="bg-custom-gray-dark border-b border-custom-gray px-8 py-4">
      <div className="flex items-center justify-between">
        {/* Left side - Workspace info */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-black flex items-center justify-center">
            <span className="text-white font-bold text-sm">
              {session?.user?.email?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-white font-medium">
              {session?.user?.email?.split('@')[0] || 'User'}'s Workspace
            </span>
            <FaChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>

        {/* Center - Search bar */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-custom-gray border border-custom-gray-light rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-custom-gray-light"
            />
          </div>
        </div>

        {/* Right side - Actions */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <FaUsers className="w-5 h-5 text-slate-400" />
            <span className="text-slate-400 text-sm">1</span>
          </div>
          
          <button className="text-slate-300 hover:text-white transition-colors">
            Invite Member
          </button>
          
          <button 
            onClick={handleNewProject}
            className="bg-black hover:bg-custom-gray text-white px-4 py-2 transition-colors"
          >
            New Project
          </button>
        </div>
      </div>
    </header>
  )
}
