"use client"

interface ProjectCardProps {
  title: string
  subtitle: string
  description: string
  status: string
  initials: string
  onClick?: () => void
}

export default function ProjectCard({ title, subtitle, description, status, initials, onClick }: ProjectCardProps) {
  return (
    <div 
      className="bg-custom-gray rounded-lg overflow-hidden hover:bg-custom-gray-light transition-colors cursor-pointer"
      onClick={onClick}
    >
      {/* Project Preview Area */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <div className="w-8 h-8 bg-black flex items-center justify-center rounded">
            <span className="text-white text-sm font-medium">{initials}</span>
          </div>
        </div>
        
        <p className="text-slate-300 text-sm mb-4">{description}</p>
        
        {/* Mock preview images */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="bg-custom-gray-light h-16 rounded flex items-center justify-center">
            <span className="text-white text-xs font-medium">Preview</span>
          </div>
          <div className="bg-custom-gray-dark h-16 rounded flex items-center justify-center">
            <span className="text-white text-xs font-medium">Mock</span>
          </div>
          <div className="bg-black h-20 rounded col-span-2 flex items-center justify-center">
            <span className="text-white text-xs font-medium">Store Layout</span>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="px-6 py-4 bg-custom-gray-dark border-t border-custom-gray">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-white font-medium">{title}</h4>
            <p className="text-slate-400 text-sm">{subtitle}</p>
          </div>
          <span className="text-slate-300 text-sm font-medium">{status}</span>
        </div>
      </div>
    </div>
  )
}
