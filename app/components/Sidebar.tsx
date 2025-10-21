"use client"

import { signOut } from "next-auth/react"
import { 
  FaUser, 
  FaCog, 
  FaComments, 
  FaEnvelope, 
  FaTh, 
  FaTrash, 
  FaPlus,
  FaSignOutAlt
} from "react-icons/fa"

export default function Sidebar() {
  return (
    <div className="w-64 bg-custom-gray-dark border-r border-custom-gray p-6">
      <div className="space-y-8">
        {/* Account Section */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Account
          </h3>
          <nav className="space-y-2">
            <a href="#" className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors">
              <FaUser className="w-5 h-5" />
              <span>Account</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors">
              <FaCog className="w-5 h-5" />
              <span>Settings</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors">
              <FaComments className="w-5 h-5" />
              <span>Updates</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors">
              <FaEnvelope className="w-5 h-5" />
              <span>Contact</span>
            </a>
          </nav>
        </div>

        {/* Projects Section */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Projects
          </h3>
          <nav className="space-y-2">
            <a href="#" className="flex items-center space-x-3 text-white bg-black px-3 py-2 transition-colors">
              <FaTh className="w-5 h-5" />
              <span>All</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors">
              <FaTrash className="w-5 h-5" />
              <span>Archive</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors">
              <FaPlus className="w-5 h-5" />
              <span>New Folder...</span>
            </a>
          </nav>
        </div>

        {/* Logout Button */}
        <div className="pt-8 border-t border-custom-gray">
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors w-full"
          >
            <FaSignOutAlt className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  )
}
