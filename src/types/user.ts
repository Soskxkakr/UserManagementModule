export type UserRole = 'Guest' | 'Admin' | 'User'
export type UserStatus = 'Active' | 'Inactive'

export interface User {
  id: string
  name: string
  email: string
  phoneNumber: string
  role: UserRole
  active: boolean
  createdAt: string
  bio: string
  avatar?: string
}

export interface CreateUserData {
  name: string
  email: string
  phoneNumber: string
  role: UserRole
  active: boolean
  bio: string
  avatar?: string
}

export interface UpdateUserData extends Partial<CreateUserData> {
  id: string
}

export interface UserFilters {
  search: string
  role: UserRole | 'All'
  status: 'Active' | 'Inactive' | 'All'
  dateFrom?: string
  dateTo?: string
}

export interface UserSort {
  field: 'name' | 'email' | 'createdAt'
  direction: 'asc' | 'desc'
}