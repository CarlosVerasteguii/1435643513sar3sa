"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export type Role = "admin" | "analista" | "capturista" | "consulta" | "auditor"

export type Permission =
  | "proyectos.read"
  | "proyectos.write"
  | "proyectos.approve"
  | "siad.read"
  | "siad.write"
  | "catalogos.manage"
  | "usuarios.manage"
  | "roles.manage"
  | "reportes.export"
  | "bitacora.view"

export interface User {
  id: string
  name: string
  email: string
  role: Role
  division?: string
  zona?: string
  avatar?: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  impersonate: (userId: string) => void
  stopImpersonation: () => void
  isImpersonating: boolean
  originalUser: User | null
}

// Role permissions mapping
const rolePermissions: Record<Role, Permission[]> = {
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

// Mock users for demo
const mockUsers: User[] = [
  {
    id: "1",
    name: "Ana García",
    email: "ana.garcia@cfe.mx",
    role: "admin",
    division: "Centro",
    zona: "CDMX",
  },
  {
    id: "2",
    name: "Carlos Mendoza",
    email: "carlos.mendoza@cfe.mx",
    role: "analista",
    division: "Norte",
    zona: "Monterrey",
  },
  {
    id: "3",
    name: "María López",
    email: "maria.lopez@cfe.mx",
    role: "capturista",
    division: "Sur",
    zona: "Guadalajara",
  },
]

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isImpersonating: false,
      originalUser: null,

      login: async (email: string, password: string) => {
        // Mock authentication
        const user = mockUsers.find((u) => u.email === email)
        if (user && password === "demo123") {
          set({ user, isAuthenticated: true })
          return true
        }
        return false
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isImpersonating: false,
          originalUser: null,
        })
      },

      impersonate: (userId: string) => {
        const { user } = get()
        const targetUser = mockUsers.find((u) => u.id === userId)
        if (user && targetUser && user.role === "admin") {
          set({
            originalUser: user,
            user: targetUser,
            isImpersonating: true,
          })
        }
      },

      stopImpersonation: () => {
        const { originalUser } = get()
        if (originalUser) {
          set({
            user: originalUser,
            originalUser: null,
            isImpersonating: false,
          })
        }
      },
    }),
    {
      name: "cfe-auth-storage",
    },
  ),
)

export const useCan = (permission: Permission): boolean => {
  const { user } = useAuth()
  if (!user) return false

  const userPermissions = rolePermissions[user.role] || []
  return userPermissions.includes(permission)
}

export const hasRole = (role: Role): boolean => {
  const { user } = useAuth()
  return user?.role === role
}
