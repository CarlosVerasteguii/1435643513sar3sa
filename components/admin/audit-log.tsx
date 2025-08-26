"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Download, User, Activity, Filter } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface AuditEvent {
  id: string
  timestamp: string
  user: string
  action: string
  entity: string
  entityId: string
  details: string
  ipAddress: string
  userAgent: string
  severity: "low" | "medium" | "high"
}

const mockAuditEvents: AuditEvent[] = [
  {
    id: "1",
    timestamp: "2024-01-15T09:30:00Z",
    user: "Ana García",
    action: "LOGIN",
    entity: "Sistema",
    entityId: "system",
    details: "Inicio de sesión exitoso",
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
    severity: "low",
  },
  {
    id: "2",
    timestamp: "2024-01-15T09:35:00Z",
    user: "Ana García",
    action: "IMPERSONATE_START",
    entity: "Usuario",
    entityId: "carlos.mendoza@cfe.mx",
    details: "Inicio de impersonación de usuario Carlos Mendoza",
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
    severity: "high",
  },
  {
    id: "3",
    timestamp: "2024-01-15T09:40:00Z",
    user: "Carlos Mendoza (impersonado por Ana García)",
    action: "PROJECT_UPDATE",
    entity: "Proyecto",
    entityId: "PRJ-2024-001",
    details: "Actualización de datos técnicos del proyecto Subestación Norte 115kV",
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    severity: "medium",
  },
  {
    id: "4",
    timestamp: "2024-01-15T09:45:00Z",
    user: "Ana García",
    action: "IMPERSONATE_END",
    entity: "Usuario",
    entityId: "carlos.mendoza@cfe.mx",
    details: "Fin de impersonación de usuario Carlos Mendoza",
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
    severity: "high",
  },
  {
    id: "5",
    timestamp: "2024-01-15T10:00:00Z",
    user: "Carlos Mendoza",
    action: "PROJECT_APPROVE",
    entity: "Proyecto",
    entityId: "PRJ-2024-002",
    details: "Aprobación del proyecto Línea AT Guadalajara-Zapopan",
    ipAddress: "192.168.1.150",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    severity: "medium",
  },
  {
    id: "6",
    timestamp: "2024-01-15T10:15:00Z",
    user: "María López",
    action: "EXPORT_PDF",
    entity: "Proyecto",
    entityId: "PRJ-2024-003",
    details: "Exportación PDF del proyecto Ampliación SE Monterrey",
    ipAddress: "192.168.1.200",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
    severity: "low",
  },
]

export function AuditLog() {
  const [events, setEvents] = useState<AuditEvent[]>(mockAuditEvents)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUser, setSelectedUser] = useState<string>("all")
  const [selectedAction, setSelectedAction] = useState<string>("all")
  const [selectedSeverity, setSelectedSeverity] = useState<string>("all")
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({})

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      !searchTerm ||
      event.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.entity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.details.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesUser = selectedUser === "all" || event.user.includes(selectedUser)
    const matchesAction = selectedAction === "all" || event.action === selectedAction
    const matchesSeverity = selectedSeverity === "all" || event.severity === selectedSeverity

    return matchesSearch && matchesUser && matchesAction && matchesSeverity
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case "LOGIN":
        return <User className="h-4 w-4" />
      case "IMPERSONATE_START":
      case "IMPERSONATE_END":
        return <Activity className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const handleExportCSV = () => {
    const csvContent = [
      ["Timestamp", "User", "Action", "Entity", "Entity ID", "Details", "IP Address", "Severity"].join(","),
      ...filteredEvents.map((event) =>
        [
          event.timestamp,
          event.user,
          event.action,
          event.entity,
          event.entityId,
          `"${event.details}"`,
          event.ipAddress,
          event.severity,
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `audit-log-${format(new Date(), "yyyy-MM-dd")}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Bitácora de Auditoría</h2>
          <p className="text-muted-foreground">Registro completo de actividades del sistema</p>
        </div>
        <Button onClick={handleExportCSV} className="gap-2">
          <Download className="h-4 w-4" />
          Exportar CSV
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtros
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Buscar</label>
              <Input
                placeholder="Usuario, acción, entidad..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Usuario</label>
              <Select value={selectedUser} onValueChange={setSelectedUser}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos los usuarios" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los usuarios</SelectItem>
                  <SelectItem value="Ana García">Ana García</SelectItem>
                  <SelectItem value="Carlos Mendoza">Carlos Mendoza</SelectItem>
                  <SelectItem value="María López">María López</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Acción</label>
              <Select value={selectedAction} onValueChange={setSelectedAction}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas las acciones" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las acciones</SelectItem>
                  <SelectItem value="LOGIN">Inicio de sesión</SelectItem>
                  <SelectItem value="IMPERSONATE_START">Inicio impersonación</SelectItem>
                  <SelectItem value="IMPERSONATE_END">Fin impersonación</SelectItem>
                  <SelectItem value="PROJECT_UPDATE">Actualizar proyecto</SelectItem>
                  <SelectItem value="PROJECT_APPROVE">Aprobar proyecto</SelectItem>
                  <SelectItem value="EXPORT_PDF">Exportar PDF</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Severidad</label>
              <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas las severidades" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las severidades</SelectItem>
                  <SelectItem value="low">Baja</SelectItem>
                  <SelectItem value="medium">Media</SelectItem>
                  <SelectItem value="high">Alta</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Eventos de Auditoría
          </CardTitle>
          <CardDescription>{filteredEvents.length} eventos encontrados</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredEvents.map((event) => (
              <div key={event.id} className="flex items-start gap-4 p-4 border rounded-lg">
                <div className="flex-shrink-0 mt-1">{getActionIcon(event.action)}</div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{event.user}</span>
                    <Badge variant="outline" className="text-xs">
                      {event.action}
                    </Badge>
                    <Badge variant="outline" className={`text-xs ${getSeverityColor(event.severity)}`}>
                      {event.severity === "low" ? "Baja" : event.severity === "medium" ? "Media" : "Alta"}
                    </Badge>
                  </div>

                  <p className="text-sm text-foreground mb-2">{event.details}</p>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{format(new Date(event.timestamp), "dd/MM/yyyy HH:mm:ss", { locale: es })}</span>
                    <span>
                      {event.entity}: {event.entityId}
                    </span>
                    <span>IP: {event.ipAddress}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
