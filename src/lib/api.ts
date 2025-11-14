import { User, CreateUserData, UpdateUserData } from '@/types/user'

const BASE_URL = 'https://68ff8c08e02b16d1753e6ed3.mockapi.io/maia/api/v1'

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`API Error: ${response.status} - ${errorText}`)
  }
  return response.json()
}

// Helper function to transform API user to our User type
const transformUser = (apiUser: any): User => ({
  id: apiUser.id,
  name: apiUser.name,
  email: apiUser.email,
  phoneNumber: apiUser.phoneNumber,
  role: apiUser.role,
  active: apiUser.active,
  createdAt: apiUser.createdAt,
  bio: apiUser.bio,
  avatar: apiUser.avatar,
})

// Helper function to transform our CreateUserData to API format
const transformCreateData = (data: CreateUserData) => ({
  name: data.name,
  email: data.email,
  phoneNumber: data.phoneNumber,
  role: data.role,
  active: data.active,
  bio: data.bio,
  avatar: data.avatar,
})

export const api = {
  async getUsers(): Promise<User[]> {
    try {
      const response = await fetch(`${BASE_URL}/user`)
      const data = await handleResponse(response)
      return data.map(transformUser)
    } catch (error) {
      throw new Error(`Failed to fetch users: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  },

  async getUser(id: string): Promise<User> {
    try {
      const response = await fetch(`${BASE_URL}/user/${id}`)
      const data = await handleResponse(response)
      return transformUser(data)
    } catch (error) {
      if (error instanceof Error && error.message.includes('404')) {
        throw new Error('User not found')
      }
      throw new Error(`Failed to fetch user: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  },

  async createUser(data: CreateUserData): Promise<User> {
    try {
      const response = await fetch(`${BASE_URL}/user`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(transformCreateData(data)),
      })
      const responseData = await handleResponse(response)
      return transformUser(responseData)
    } catch (error) {
      throw new Error(`Failed to create user: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  },

  async updateUser(data: UpdateUserData): Promise<User> {
    try {
      const { id, ...updateData } = data
      const response = await fetch(`${BASE_URL}/user/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      })
      const responseData = await handleResponse(response)
      return transformUser(responseData)
    } catch (error) {
      if (error instanceof Error && error.message.includes('404')) {
        throw new Error('User not found')
      }
      throw new Error(`Failed to update user: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  },

  async deleteUser(id: string): Promise<void> {
    try {
      const response = await fetch(`${BASE_URL}/user/${id}`, {
        method: 'DELETE',
      })
      await handleResponse(response)
    } catch (error) {
      if (error instanceof Error && error.message.includes('404')) {
        throw new Error('User not found')
      }
      throw new Error(`Failed to delete user: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  },

  async deleteUsers(ids: string[]): Promise<void> {
    try {
      // MockAPI doesn't support bulk delete, so we'll delete one by one
      const deletePromises = ids.map(async (id) => {
        const response = await fetch(`${BASE_URL}/user/${id}`, {
          method: 'DELETE',
        })
        await handleResponse(response)
      })
      await Promise.all(deletePromises)
    } catch (error) {
      throw new Error(`Failed to delete users: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  },

  async restoreUsers(users: User[]): Promise<void> {
    try {
      // For restore functionality, we'll recreate the users
      const restorePromises = users.map(async (user) => {
        const { id, ...userData } = user
        const response = await fetch(`${BASE_URL}/user`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(transformCreateData(userData as CreateUserData)),
        })
        const responseData = await handleResponse(response)
        return transformUser(responseData)
      })
      await Promise.all(restorePromises)
    } catch (error) {
      throw new Error(`Failed to restore users: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }
}