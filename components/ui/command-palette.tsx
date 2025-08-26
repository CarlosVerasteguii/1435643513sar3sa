"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  FolderOpen,
  Plus,
  FileDown,
  CheckCircle,
  FileText,
  LayoutDashboard,
  Users,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Command {
  id: string
  label: string
  description?: string
  icon: any
  action: () => void
  keywords: string[]
  permission?: string
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")
  const { user } = useAuth()

  const commands: Command[] = [
    {
      id: "dashboard",
      label: "Ir a Dashboard",
      description: "Vista principal del sistema",
      icon: LayoutDashboard,
      action: () => (window.location.href = "/"),
      keywords: ["dashboard", "inicio", "principal"],
    },
    {
      id: "projects",
      label: "Ir a Proyectos",
      description: "Lista de proyectos eléctricos",
      icon: FolderOpen,
      action: () => (window.location.href = "/proyectos"),
      keywords: ["proyectos", "lista", "projects"],
      permission: "proyectos.read",
    },
    {
      id: "new-project",
      label: "Nuevo Proyecto",
      description: "Crear un nuevo proyecto eléctrico",
      icon: Plus,
      action: () => (window.location.href = "/proyectos/nuevo"),
      keywords: ["nuevo", "crear", "proyecto"],
      permission: "proyectos.write",
    },
    {
      id: "search",
      label: "Buscar Proyectos",
      description: "Buscar en la base de datos",
      icon: Search,
      action: () => console.log("Search action"),
      keywords: ["buscar", "search", "encontrar"],
    },
    {
      id: "export",
      label: "Exportar PDF",
      description: "Exportar proyecto actual",
      icon: FileDown,
      action: () => window.print(),
      keywords: ["exportar", "pdf", "imprimir"],
    },
    {
      id: "validate",
      label: "Validar Proyecto",
      description: "Ejecutar validaciones",
      icon: CheckCircle,
      action: () => console.log("Validate action"),
      keywords: ["validar", "verificar", "check"],
    },
    {
      id: "bitacora",
      label: "Abrir Bitácora",
      description: "Ver historial de cambios",
      icon: FileText,
      action: () => (window.location.href = "/admin/bitacora"),
      keywords: ["bitacora", "historial", "log"],
      permission: "bitacora.view",
    },
    {
      id: "users",
      label: "Gestión de Usuarios",
      description: "Administrar usuarios del sistema",
      icon: Users,
      action: () => (window.location.href = "/admin/usuarios"),
      keywords: ["usuarios", "admin", "gestión"],
      permission: "usuarios.manage",
    },
    {
      id: "settings",
      label: "Configuración",
      description: "Ajustes del sistema",
      icon: Settings,
      action: () => (window.location.href = "/admin/ajustes"),
      keywords: ["configuración", "ajustes", "settings"],
      permission: "usuarios.manage",
    },
  ]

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

  const filteredCommands = commands
    .filter((cmd) => canAccess(cmd.permission))
    .filter((cmd) => {
      if (!search) return true
      const searchLower = search.toLowerCase()
      return (
        cmd.label.toLowerCase().includes(searchLower) ||
        cmd.description?.toLowerCase().includes(searchLower) ||
        cmd.keywords.some((keyword) => keyword.toLowerCase().includes(searchLower))
      )
    })

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault()
        setOpen(true)
      }
      if (e.key === "Escape") {
        setOpen(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  const handleCommand = (command: Command) => {
    setOpen(false)
    setSearch("")
    command.action()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl p-0">
        <div className="flex items-center border-b px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground mr-3" />
          <Input
            placeholder="Buscar comandos... (Ctrl+K)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
            autoFocus
          />
        </div>

        <div className="max-h-96 overflow-y-auto">
          {filteredCommands.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">No se encontraron comandos</div>
          ) : (
            <div className="p-2">
              {filteredCommands.map((command) => (
                <button
                  key={command.id}
                  onClick={() => handleCommand(command)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-3 text-left rounded-md hover:bg-accent hover:text-accent-foreground transition-colors",
                  )}
                >
                  <command.icon className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium">{command.label}</div>
                    {command.description && (
                      <div className="text-sm text-muted-foreground truncate">{command.description}</div>
                    )}
                  </div>
                  {command.permission && (
                    <Badge variant="secondary" className="text-xs">
                      {command.permission.split(".")[0]}
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="border-t px-4 py-3 text-xs text-muted-foreground">
          <div className="flex items-center justify-between">
            <span>Presiona Enter para ejecutar</span>
            <span>Esc para cerrar</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
