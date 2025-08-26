import type { ReactNode } from "react"
import { useCan, type Permission } from "@/lib/auth"

interface WithPermissionProps {
  permission: Permission
  children: ReactNode
  fallback?: ReactNode
  hideWhenDenied?: boolean
}

export function WithPermission({ permission, children, fallback = null, hideWhenDenied = false }: WithPermissionProps) {
  const canAccess = useCan(permission)

  if (!canAccess) {
    if (hideWhenDenied) {
      return null
    }
    return <>{fallback}</>
  }

  return <>{children}</>
}
