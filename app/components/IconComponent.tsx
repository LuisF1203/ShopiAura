'use client';

import React from 'react';
import { IconInfo } from '@/app/lib/icon-converter';

interface IconComponentProps {
  iconInfo: IconInfo;
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function IconComponent({ 
  iconInfo, 
  size = 24, 
  color = 'currentColor', 
  className = '',
  style = {}
}: IconComponentProps) {
  const { component: IconComponent } = iconInfo;
  
  return (
    <IconComponent 
      size={size} 
      color={color}
      className={className}
      style={style}
    />
  );
}

// Component for displaying icon info in a readable format
export function IconDisplay({ iconInfo, size = 24 }: { iconInfo: IconInfo; size?: number }) {
  return (
    <div className="flex items-center gap-2">
      <IconComponent iconInfo={iconInfo} size={size} />
      <span className="text-sm text-gray-600">
        {iconInfo.prefix}{iconInfo.name}
      </span>
    </div>
  );
}
