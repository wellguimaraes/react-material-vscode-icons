import * as React from "react";
import { clsx } from 'clsx'

import { getFileIcon, getFolderIcon } from './fileIconMapping'
import * as Icons from './icons'

interface FileIconProps {
  fileName: string
  isFolder?: boolean
  isExpanded?: boolean
  className?: string
  size?: number
}

// Helper function to get icon component
function getIconComponent(
  iconName: string,
): React.ComponentType<React.SVGProps<SVGSVGElement>> | undefined {
  // Try to get the icon from the Icons object
  return (
    Icons as Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>>
  )[iconName]
}

export const FileIcon = ({
  fileName,
  isFolder = false,
  isExpanded = false,
  className,
  size = 16,
}: FileIconProps) => {
  const iconName = isFolder
    ? getFolderIcon(fileName, isExpanded)
    : getFileIcon(fileName)

  // Get the icon component dynamically
  const IconComponent = getIconComponent(iconName)

  // Fallback icons
  const FallbackFileIcon =
    getIconComponent('Document') || getIconComponent('File')
  const FallbackFolderIcon = isExpanded
    ? getIconComponent('FolderOpen') || getIconComponent('Folder')
    : getIconComponent('Folder')

  const ActualIcon =
    IconComponent || (isFolder ? FallbackFolderIcon : FallbackFileIcon)

  return (
    <div
      className={clsx(
        'flex flex-shrink-0 items-center justify-center',
        className,
      )}
      style={{ width: size, height: size }}
      title={`${fileName} (${iconName})`}
    >
      {ActualIcon ? (
        <ActualIcon width={size} height={size} className="text-current" />
      ) : (
        <div className="h-full w-full rounded-sm bg-current opacity-20" />
      )}
    </div>
  )
}
