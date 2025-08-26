"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Shield, Plus, Copy } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Permission {
  id: string
  name: string
  description: string
  category: string
}

interface Role {
  id: string
  name: string
  description: string
  permissions: string[]
  userCount: number
}

const permissions: Permission[] = [
  { id: "proyectos.read", name: "Leer Proyectos", description: "Ver información de proyectos", category: "Proyectos" },
  { id: "proyectos.write", name: "Escribir Proyectos", description: "Crear y editar proyectos", category: "Proyectos" },
  {
    id: "proyectos.approve",
    name: "Aprobar Proyectos",
    description: "Aprobar y rechazar proyectos",
    category: "Proyectos",
  },
  { id: "siad.read", name: "Leer SIAD", description: "Ver datos del sistema SIAD", category: "SIAD" },
  { id: "siad.write", name: "Escribir SIAD", description: "Editar datos del sistema SIAD", category: "SIAD" },
  {
    id: "catalogos.manage",
    name: "Gestionar Catálogos",
    description: "Administrar catálogos del sistema",
    category: "Administración",
  },
  {
    id: "usuarios.manage",
    name: "Gestionar Usuarios",
    description: "Administrar usuarios y roles",
    category: "Administración",
  },
  { id: "roles.manage", name: "Gestionar Roles", description: "Crear y modificar roles", category: "Administración" },
  {
    id: "reportes.export",
    name: "Exportar Reportes",
    description: "Generar y exportar reportes",
    category: "Reportes",
  },
  { id: "bitacora.view", name: "Ver Bitácora", description: "Acceder al registro de auditoría", category: "Auditoría" },
]

const mockRoles: Role[] = [
  {
    id: "admin",
    name: "Administrador",
    description: "Acceso completo al sistema",
    permissions: permissions.map((p) => p.id),
    userCount: 3,
  },
  {
    id: "analista",
    name: "Analista",
    description: "Análisis y aprobación de proyectos",
    permissions: [
      "proyectos.read",
      "proyectos.write",
      "proyectos.approve",
      "siad.read",
      "siad.write",
      "reportes.export",
      "bitacora.view",
    ],
    userCount: 8,
  },
  {
    id: "capturista",
    name: "Capturista",
    description: "Captura y edición de proyectos",
    permissions: ["proyectos.read", "proyectos.write", "siad.read"],
    userCount: 15,
  },
  {
    id: "consulta",
    name: "Consulta",
    description: "Solo lectura de información",
    permissions: ["proyectos.read", "siad.read"],
    userCount: 25,
  },
  {
    id: "auditor",
    name: "Auditor",
    description: "Revisión y auditoría del sistema",
    permissions: ["proyectos.read", "siad.read", "bitacora.view", "reportes.export"],
    userCount: 5,
  },
]

export function RolesManagement() {
  const [roles, setRoles] = useState<Role[]>(mockRoles)
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newRoleName, setNewRoleName] = useState("")
  const [newRoleDescription, setNewRoleDescription] = useState("")
  const [newRolePermissions, setNewRolePermissions] = useState<string[]>([])
  const { toast } = useToast()

  const permissionsByCategory = permissions.reduce(
    (acc, permission) => {
      if (!acc[permission.category]) {
        acc[permission.category] = []
      }
      acc[permission.category].push(permission)
      return acc
    },
    {} as Record<string, Permission[]>,
  )

  const handlePermissionChange = (roleId: string, permissionId: string, checked: boolean) => {
    setRoles(
      roles.map((role) => {
        if (role.id === roleId) {
          const newPermissions = checked
            ? [...role.permissions, permissionId]
            : role.permissions.filter((p) => p !== permissionId)
          return { ...role, permissions: newPermissions }
        }
        return role
      }),
    )
  }

  const handleSaveRole = (roleId: string) => {
    toast({
      title: "Rol actualizado",
      description: "Los permisos del rol han sido guardados exitosamente",
    })
  }

  const handleCreateRole = () => {
    const newRole: Role = {
      id: newRoleName.toLowerCase().replace(/\s+/g, "-"),
      name: newRoleName,
      description: newRoleDescription,
      permissions: newRolePermissions,
      userCount: 0,
    }

    setRoles([...roles, newRole])
    setIsCreateDialogOpen(false)
    setNewRoleName("")
    setNewRoleDescription("")
    setNewRolePermissions([])

    toast({
      title: "Rol creado",
      description: "El nuevo rol ha sido creado exitosamente",
    })
  }

  const handleCloneRole = (role: Role) => {
    const clonedRole: Role = {
      ...role,
      id: `${role.id}-copy`,
      name: `${role.name} (Copia)`,
      userCount: 0,
    }

    setRoles([...roles, clonedRole])
    toast({
      title: "Rol clonado",
      description: "El rol ha sido clonado exitosamente",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Gestión de Roles</h2>
          <p className="text-muted-foreground">Configurar roles y permisos del sistema</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Nuevo Rol
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Crear Nuevo Rol</DialogTitle>
              <DialogDescription>Defina el nombre, descripción y permisos para el nuevo rol</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="roleName">Nombre del rol</Label>
                  <Input
                    id="roleName"
                    value={newRoleName}
                    onChange={(e) => setNewRoleName(e.target.value)}
                    placeholder="Ej. Supervisor"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="roleDescription">Descripción</Label>
                  <Textarea
                    id="roleDescription"
                    value={newRoleDescription}
                    onChange={(e) => setNewRoleDescription(e.target.value)}
                    placeholder="Descripción del rol..."
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label>Permisos</Label>
                {Object.entries(permissionsByCategory).map(([category, categoryPermissions]) => (
                  <div key={category} className="space-y-2">
                    <h4 className="font-medium text-sm">{category}</h4>
                    <div className="grid grid-cols-2 gap-2 pl-4">
                      {categoryPermissions.map((permission) => (
                        <div key={permission.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={`new-${permission.id}`}
                            checked={newRolePermissions.includes(permission.id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setNewRolePermissions([...newRolePermissions, permission.id])
                              } else {
                                setNewRolePermissions(newRolePermissions.filter((p) => p !== permission.id))
                              }
                            }}
                          />
                          <Label htmlFor={`new-${permission.id}`} className="text-sm">
                            {permission.name}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleCreateRole} disabled={!newRoleName.trim()}>
                  Crear Rol
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6">
        {roles.map((role) => (
          <Card key={role.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    {role.name}
                  </CardTitle>
                  <CardDescription>
                    {role.description} • {role.userCount} usuarios asignados
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleCloneRole(role)}>
                    <Copy className="h-4 w-4 mr-2" />
                    Clonar
                  </Button>
                  <Button size="sm" onClick={() => handleSaveRole(role.id)}>
                    Guardar Cambios
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(permissionsByCategory).map(([category, categoryPermissions]) => (
                  <div key={category}>
                    <h4 className="font-medium text-sm mb-3 text-muted-foreground">{category}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {categoryPermissions.map((permission) => (
                        <div key={permission.id} className="flex items-center space-x-3 p-2 rounded border">
                          <Checkbox
                            id={`${role.id}-${permission.id}`}
                            checked={role.permissions.includes(permission.id)}
                            onCheckedChange={(checked) =>
                              handlePermissionChange(role.id, permission.id, checked as boolean)
                            }
                          />
                          <div className="flex-1 min-w-0">
                            <Label
                              htmlFor={`${role.id}-${permission.id}`}
                              className="text-sm font-medium cursor-pointer"
                            >
                              {permission.name}
                            </Label>
                            <p className="text-xs text-muted-foreground">{permission.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
