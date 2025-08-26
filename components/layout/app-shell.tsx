"use client"

import { type ReactNode, useState } from "react"
import { useAuth } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  FolderOpen,
  Settings,
  Users,
  Shield,
  Database,
  FileText,
  BarChart3,
  Activity,
  Menu,
  X,
  AlertTriangle,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface AppShellProps {
  children: ReactNode
}

interface NavItem {
  label: string
  href: string
  icon: any
  permission?: string
  badge?: string
}

const navigationGroups = [
  {
    label: "Principal",
    items: [
      { label: "Dashboard", href: "/", icon: LayoutDashboard },
      { label: "Proyectos", href: "/proyectos", icon: FolderOpen, permission: "proyectos.read" },
    ],
  },
  {
    label: "Administración",
    items: [
      { label: "Usuarios", href: "/admin/usuarios", icon: Users, permission: "usuarios.manage" },
      { label: "Roles", href: "/admin/roles", icon: Shield, permission: "roles.manage" },
      { label: "Catálogos", href: "/admin/catalogos", icon: Database, permission: "catalogos.manage" },
      { label: "Bitácora", href: "/admin/bitacora", icon: FileText, permission: "bitacora.view" },
      { label: "Reportes", href: "/admin/reportes", icon: BarChart3, permission: "reportes.export" },
      { label: "Salud", href: "/admin/salud", icon: Activity, permission: "usuarios.manage" },
      { label: "Ajustes", href: "/admin/ajustes", icon: Settings, permission: "usuarios.manage" },
    ],
  },
]

export function AppShell({ children }: AppShellProps) {
  const { user, isImpersonating, originalUser, stopImpersonation } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const canAccess = (permission?: string) => {
    if (!permission || !user) return true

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
    return userPermissions.includes(permission)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Impersonation Banner */}
      {isImpersonating && (
        <div className="bg-red-600 text-white px-4 py-2 text-sm flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            <span>
              Impersonando a <strong>{user?.name}</strong> ({user?.role})
            </span>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="text-white border-white hover:bg-white hover:text-red-600 bg-transparent"
            onClick={stopImpersonation}
          >
            Salir de impersonación
          </Button>
        </div>
      )}

      {/* Top Bar */}
      <header className="border-b bg-card">
        <div className="flex h-16 items-center px-6">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">CFE</span>
              </div>
              <div>
                <h1 className="font-semibold text-lg">Sistema CFE</h1>
              </div>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-4">
            <div className="text-sm">
              <div className="font-medium">{user?.name}</div>
              <div className="text-muted-foreground capitalize">{user?.role}</div>
            </div>
            <Badge variant="secondary" className="capitalize">
              {user?.role}
            </Badge>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r transform transition-transform duration-200 ease-in-out md:relative md:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex flex-col h-full pt-16 md:pt-0">
            <nav className="flex-1 px-4 py-6 space-y-6">
              {navigationGroups.map((group) => (
                <div key={group.label}>
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    {group.label}
                  </h3>
                  <div className="space-y-1">
                    {group.items
                      .filter((item) => canAccess(item.permission))
                      .map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          className="flex items-center gap-3 px-3 py-2 text-sm rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          <item.icon className="h-4 w-4" />
                          <span>{item.label}</span>
                          {item.badge && (
                            <Badge variant="secondary" className="ml-auto text-xs">
                              {item.badge}
                            </Badge>
                          )}
                        </a>
                      ))}
                  </div>
                </div>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-screen">{children}</main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  )
}
