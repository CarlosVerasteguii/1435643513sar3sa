"use client"

import type { ReactNode } from "react"
import { useAuth, type Permission } from "@/lib/auth"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ShieldX, Info } from "lucide-react"

interface ProtectedRouteProps {
  children: ReactNode
  requiredPermission?: Permission
  fallback?: ReactNode
}

export function ProtectedRoute({ children, requiredPermission, fallback }: ProtectedRouteProps) {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="space-y-4">
          <Alert className="max-w-md">
            <ShieldX className="h-4 w-4" />
            <AlertDescription>Debe iniciar sesión para acceder a esta página.</AlertDescription>
          </Alert>

          <Alert className="max-w-md">
            <Info className="h-4 w-4" />
            <AlertDescription>
              Si continúa teniendo problemas, contacte al administrador del sistema.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    )
  }

  if (requiredPermission && user) {
    const rolePermissions = {
      admin: [
        "proyectos.read",
        "proyectos.write",
        "proyectos.approve",
        "siad.read",
        "siad.write",
        "catalogos.manage",
        "usuarios.manage",
        "roles.manage",
        "reportes.export",
        "bitacora.view",
      ],
      analista: [
        "proyectos.read",
        "proyectos.write",
        "proyectos.approve",
        "siad.read",
        "siad.write",
        "reportes.export",
        "bitacora.view",
      ],
      capturista: ["proyectos.read", "proyectos.write", "siad.read"],
      consulta: ["proyectos.read", "siad.read"],
      auditor: ["proyectos.read", "siad.read", "bitacora.view", "reportes.export"],
    }

    const userPermissions = rolePermissions[user.role] || []
    const hasPermission = userPermissions.includes(requiredPermission)

    if (!hasPermission) {
      return (
        fallback || (
          <div className="flex items-center justify-center min-h-screen">
            <Alert className="max-w-md">
              <ShieldX className="h-4 w-4" />
              <AlertDescription>No tiene permisos para acceder a esta página.</AlertDescription>
            </Alert>
          </div>
        )
      )
    }
  }

  return <>{children}</>
}
