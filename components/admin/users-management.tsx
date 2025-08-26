"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Users, Plus, MoreVertical, Edit, Trash2, UserCheck, Key, AlertTriangle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface User {
  id: string
  name: string
  email: string
  role: "admin" | "analista" | "capturista" | "consulta" | "auditor"
  division?: string
  zona?: string
  status: "active" | "inactive"
  lastLogin?: string
  createdAt: string
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "Ana García",
    email: "ana.garcia@cfe.mx",
    role: "admin",
    division: "Centro",
    zona: "CDMX",
    status: "active",
    lastLogin: "2024-01-15 09:30",
    createdAt: "2023-06-15",
  },
  {
    id: "2",
    name: "Carlos Mendoza",
    email: "carlos.mendoza@cfe.mx",
    role: "analista",
    division: "Norte",
    zona: "Monterrey",
    status: "active",
    lastLogin: "2024-01-14 16:45",
    createdAt: "2023-08-20",
  },
  {
    id: "3",
    name: "María López",
    email: "maria.lopez@cfe.mx",
    role: "capturista",
    division: "Sur",
    zona: "Guadalajara",
    status: "active",
    lastLogin: "2024-01-13 11:20",
    createdAt: "2023-09-10",
  },
  {
    id: "4",
    name: "Roberto Silva",
    email: "roberto.silva@cfe.mx",
    role: "consulta",
    division: "Oriente",
    zona: "Veracruz",
    status: "inactive",
    lastLogin: "2024-01-05 14:15",
    createdAt: "2023-11-02",
  },
]

export function UsersManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const { toast } = useToast()
  const { impersonate, user: currentUser } = useAuth()

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleImpersonate = (userId: string) => {
    impersonate(userId)
    toast({
      title: "Impersonación iniciada",
      description: "Ahora está navegando como el usuario seleccionado",
      variant: "destructive",
    })
  }

  const handleResetPassword = (user: User) => {
    toast({
      title: "Contraseña restablecida",
      description: `Se ha enviado un correo de restablecimiento a ${user.email}`,
    })
  }

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter((u) => u.id !== userId))
    toast({
      title: "Usuario eliminado",
      description: "El usuario ha sido eliminado del sistema",
    })
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-100 text-red-800 border-red-200"
      case "analista":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "capturista":
        return "bg-green-100 text-green-800 border-green-200"
      case "consulta":
        return "bg-gray-100 text-gray-800 border-gray-200"
      case "auditor":
        return "bg-purple-100 text-purple-800 border-purple-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    return status === "active"
      ? "bg-green-100 text-green-800 border-green-200"
      : "bg-red-100 text-red-800 border-red-200"
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Gestión de Usuarios</h2>
          <p className="text-muted-foreground">Administrar usuarios y permisos del sistema</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Nuevo Usuario
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Crear Nuevo Usuario</DialogTitle>
              <DialogDescription>Ingrese los datos del nuevo usuario del sistema</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre completo</Label>
                <Input id="name" placeholder="Ej. Juan Pérez" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Correo electrónico</Label>
                <Input id="email" type="email" placeholder="juan.perez@cfe.mx" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Rol</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Administrador</SelectItem>
                    <SelectItem value="analista">Analista</SelectItem>
                    <SelectItem value="capturista">Capturista</SelectItem>
                    <SelectItem value="consulta">Consulta</SelectItem>
                    <SelectItem value="auditor">Auditor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="division">División</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="División" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="centro">Centro</SelectItem>
                      <SelectItem value="norte">Norte</SelectItem>
                      <SelectItem value="sur">Sur</SelectItem>
                      <SelectItem value="oriente">Oriente</SelectItem>
                      <SelectItem value="occidente">Occidente</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zona">Zona</Label>
                  <Input id="zona" placeholder="Ej. CDMX" />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button
                  onClick={() => {
                    setIsCreateDialogOpen(false)
                    toast({ title: "Usuario creado", description: "El nuevo usuario ha sido creado exitosamente" })
                  }}
                >
                  Crear Usuario
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Usuarios del Sistema
              </CardTitle>
              <CardDescription>{users.length} usuarios registrados</CardDescription>
            </div>
            <div className="w-64">
              <Input
                placeholder="Buscar usuarios..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Usuario</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead>División/Zona</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Último acceso</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{user.name}</div>
                      <div className="text-sm text-muted-foreground">{user.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`capitalize ${getRoleColor(user.role)}`}>
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{user.division}</div>
                      <div className="text-muted-foreground">{user.zona}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`capitalize ${getStatusColor(user.status)}`}>
                      {user.status === "active" ? "Activo" : "Inactivo"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-muted-foreground">{user.lastLogin || "Nunca"}</div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedUser(user)}>
                          <Edit className="h-4 w-4 mr-2" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleResetPassword(user)}>
                          <Key className="h-4 w-4 mr-2" />
                          Restablecer contraseña
                        </DropdownMenuItem>
                        {currentUser?.role === "admin" && user.id !== currentUser.id && (
                          <DropdownMenuItem onClick={() => handleImpersonate(user.id)}>
                            <UserCheck className="h-4 w-4 mr-2" />
                            Impersonar
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem onClick={() => handleDeleteUser(user.id)} className="text-red-600">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {currentUser?.role === "admin" && (
        <Alert className="border-yellow-200 bg-yellow-50">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <strong>Impersonación disponible:</strong> Como administrador, puede impersonar otros usuarios para probar
            permisos y funcionalidades.
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}
