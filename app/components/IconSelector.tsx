'use client';

import React, { useState, useMemo } from 'react';
import { ICON_CATEGORIES, IconInfo, searchIcons } from '@/app/lib/icon-converter';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface IconSelectorProps {
  onIconSelect: (iconInfo: IconInfo) => void;
  onClose: () => void;
  isOpen: boolean;
}

export default function IconSelector({ onIconSelect, onClose, isOpen }: IconSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Feather Icons (Fi)');
  const [selectedIcon, setSelectedIcon] = useState<IconInfo | null>(null);

  const filteredIcons = useMemo(() => {
    if (searchQuery.trim()) {
      return searchIcons(searchQuery);
    }
    
    const categoryData = ICON_CATEGORIES[selectedCategory as keyof typeof ICON_CATEGORIES];
    if (!categoryData) return [];
    
    return Object.entries(categoryData.icons).map(([name, component]) => ({
      category: selectedCategory,
      name,
      component,
      prefix: categoryData.prefix
    }));
  }, [searchQuery, selectedCategory]);

  const handleIconClick = (iconInfo: IconInfo) => {
    setSelectedIcon(iconInfo);
  };

  const handleConfirm = () => {
    if (selectedIcon) {
      onIconSelect(selectedIcon);
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-5/6 flex flex-col bg-gray-900 border-gray-700 text-white">
        <DialogHeader>
          <DialogTitle>Seleccionar Icono</DialogTitle>
          <DialogDescription>
            Elige un icono para tu componente. Puedes buscar por nombre o filtrar por categoría.
          </DialogDescription>
        </DialogHeader>

        {/* Search and Category Filter */}
        <div className="space-y-4">
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Buscar iconos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-3 py-2 bg-gray-800 border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 bg-gray-800 border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {Object.keys(ICON_CATEGORIES).map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          
          {selectedIcon && (
            <div className="flex items-center gap-2 p-2 bg-blue-900 rounded-md">
              <div className="text-blue-300">
                {React.createElement(selectedIcon.component, { size: 20 })}
              </div>
              <span className="text-sm font-medium text-blue-100">
                {selectedIcon.prefix}{selectedIcon.name}
              </span>
            </div>
          )}
        </div>

        {/* Icons Grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-8 gap-2">
            {filteredIcons.map((iconInfo, index) => {
              const IconComponent = iconInfo.component;
              const isSelected = selectedIcon?.category === iconInfo.category && 
                                selectedIcon?.name === iconInfo.name;
              
              return (
                <button
                  key={`${iconInfo.category}-${iconInfo.name}-${index}`}
                  onClick={() => handleIconClick(iconInfo)}
                  className={`p-3 rounded-lg border-2 transition-all hover:bg-gray-700 ${
                    isSelected 
                      ? 'border-blue-500 bg-blue-900' 
                      : 'border-gray-600 hover:border-gray-500'
                  }`}
                  title={`${iconInfo.prefix}${iconInfo.name}`}
                >
                  <div className="flex flex-col items-center gap-1">
                    <IconComponent size={24} className="text-gray-300" />
                    <span className="text-xs text-gray-400 text-center leading-tight">
                      {iconInfo.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          
          {filteredIcons.length === 0 && (
            <div className="text-center py-8 text-gray-400">
              No se encontraron iconos con "{searchQuery}"
            </div>
          )}
        </div>

        <DialogFooter>
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-400 hover:text-gray-200 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedIcon}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
          >
            Seleccionar
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
