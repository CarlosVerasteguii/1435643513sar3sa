"use client"

import { useAuth } from "@/lib/auth"
import { LoginForm } from "@/components/auth/login-form"
import { AppShell } from "@/components/layout/app-shell"
import { CommandPalette } from "@/components/ui/command-palette"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, Zap, DollarSign, FolderOpen, Clock, AlertTriangle, Plus } from "lucide-react"

// Mock data for dashboard
const kpiData = {
  totalProjects: 156,
  activeProjects: 42,
  pendingApproval: 8,
  totalInvestment: 2450000000,
  totalCapacityMVA: 1250,
  totalCapacityMW: 980,
}

const recentProjects = [
  {
    id: "PRJ-2024-001",
    name: "Subestación Norte 115kV",
    status: "En revisión",
    investment: 45000000,
    capacity: "50 MVA",
    division: "Centro",
    updatedAt: "2024-01-15",
  },
  {
    id: "PRJ-2024-002",
    name: "Línea AT Guadalajara-Zapopan",
    status: "Aprobado",
    investment: 78000000,
    capacity: "138 kV",
    division: "Occidente",
    updatedAt: "2024-01-14",
  },
  {
    id: "PRJ-2024-003",
    name: "Ampliación SE Monterrey",
    status: "Borrador",
    investment: 32000000,
    capacity: "25 MVA",
    division: "Norte",
    updatedAt: "2024-01-13",
  },
]

const pendingApprovals = [
  {
    id: "PRJ-2024-004",
    name: "Subestación Industrial Tijuana",
    submittedBy: "Carlos Mendoza",
    submittedAt: "2024-01-12",
    priority: "Alta",
  },
  {
    id: "PRJ-2024-005",
    name: "Red MT Cancún Centro",
    submittedBy: "María López",
    submittedAt: "2024-01-11",
    priority: "Media",
  },
]

function Dashboard() {
  const { user } = useAuth()

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Activo":
      case "Aprobado":
        return "bg-green-100 text-green-800 border-green-200"
      case "En revisión":
      case "En Proceso":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Borrador":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Alta":
        return "bg-red-100 text-red-800 border-red-200"
      case "Media":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Baja":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Breadcrumbs items={[{ label: "Dashboard", current: true }]} className="mb-2" />
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Bienvenido, {user?.name} - Vista general del sistema CFE</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nuevo Proyecto
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Proyectos Activos</p>
                <p className="text-2xl font-bold text-foreground">{kpiData.activeProjects}</p>
                <p className="text-xs text-muted-foreground">de {kpiData.totalProjects} totales</p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pendientes Aprobación</p>
                <p className="text-2xl font-bold text-foreground">{kpiData.pendingApproval}</p>
                <p className="text-xs text-muted-foreground">requieren revisión</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Inversión Total</p>
                <p className="text-2xl font-bold text-foreground">
                  $
                  {new Intl.NumberFormat("es-MX", {
                    notation: "compact",
                    maximumFractionDigits: 1,
                  }).format(kpiData.totalInvestment)}
                </p>
                <p className="text-xs text-muted-foreground">MXN</p>
              </div>
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Capacidad Total</p>
                <p className="text-2xl font-bold text-foreground">{kpiData.totalCapacityMVA} MVA</p>
                <p className="text-xs text-muted-foreground">{kpiData.totalCapacityMW} MW</p>
              </div>
              <Zap className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FolderOpen className="h-5 w-5" />
              Proyectos Recientes
            </CardTitle>
            <CardDescription>Últimos proyectos actualizados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentProjects.map((project) => (
                <div key={project.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{project.name}</span>
                      <Badge variant="outline" className={`text-xs ${getStatusColor(project.status)}`}>
                        {project.status}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {project.id} • {project.division} • {project.capacity}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      ${new Intl.NumberFormat("es-MX").format(project.investment)}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">{project.updatedAt}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Approvals */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Pendientes de Aprobación
            </CardTitle>
            <CardDescription>Proyectos que requieren su revisión</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingApprovals.map((project) => (
                <div key={project.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{project.name}</span>
                      <Badge variant="outline" className={`text-xs ${getPriorityColor(project.priority)}`}>
                        {project.priority}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {project.id} • Por {project.submittedBy}
                    </div>
                    <div className="text-xs text-muted-foreground">Enviado: {project.submittedAt}</div>
                  </div>
                  <Button size="sm" variant="outline">
                    Revisar
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function CFEEnterpriseSystem() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <LoginForm />
  }

  return (
    <AppShell>
      <Dashboard />
      <CommandPalette />
    </AppShell>
  )
}
