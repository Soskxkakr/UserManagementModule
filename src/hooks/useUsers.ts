import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { api } from '@/lib/api'
import { User, CreateUserData, UpdateUserData } from '@/types/user'

export const USERS_QUERY_KEY = ['users']

export function useUsers() {
  return useQuery({
    queryKey: USERS_QUERY_KEY,
    queryFn: api.getUsers,
  })
}

export function useUser(id: string) {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => api.getUser(id),
    enabled: !!id,
  })
}

export function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: api.createUser,
    onMutate: async (newUser: CreateUserData) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: USERS_QUERY_KEY })

      // Snapshot previous value
      const previousUsers = queryClient.getQueryData<User[]>(USERS_QUERY_KEY)

      // Optimistically update
      const optimisticUser: User = {
        ...newUser,
        id: `temp-${Date.now()}`,
        createdAt: new Date().toISOString(),
      }

      queryClient.setQueryData<User[]>(USERS_QUERY_KEY, (old = []) => [
        optimisticUser,
        ...old,
      ])

      return { previousUsers, optimisticUser }
    },
    onError: (error, newUser, context) => {
      // Rollback on error
      if (context?.previousUsers) {
        queryClient.setQueryData(USERS_QUERY_KEY, context.previousUsers)
      }
      toast.error('Failed to create user: ' + error.message)
    },
    onSuccess: (createdUser, newUser, context) => {
      // Replace optimistic update with real data
      queryClient.setQueryData<User[]>(USERS_QUERY_KEY, (old = []) =>
        old.map((user) =>
          user.id === context?.optimisticUser.id ? createdUser : user
        )
      )
      toast.success('User created successfully')
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY })
    },
  })
}

export function useUpdateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: api.updateUser,
    onMutate: async (updatedUser: UpdateUserData) => {
      await queryClient.cancelQueries({ queryKey: USERS_QUERY_KEY })
      await queryClient.cancelQueries({ queryKey: ['user', updatedUser.id] })

      const previousUsers = queryClient.getQueryData<User[]>(USERS_QUERY_KEY)
      const previousUser = queryClient.getQueryData<User>(['user', updatedUser.id])

      // Optimistically update users list
      queryClient.setQueryData<User[]>(USERS_QUERY_KEY, (old = []) =>
        old.map((user) =>
          user.id === updatedUser.id ? { ...user, ...updatedUser } : user
        )
      )

      // Optimistically update single user
      if (previousUser) {
        queryClient.setQueryData(['user', updatedUser.id], {
          ...previousUser,
          ...updatedUser,
        })
      }

      return { previousUsers, previousUser }
    },
    onError: (error, updatedUser, context) => {
      if (context?.previousUsers) {
        queryClient.setQueryData(USERS_QUERY_KEY, context.previousUsers)
      }
      if (context?.previousUser) {
        queryClient.setQueryData(['user', updatedUser.id], context.previousUser)
      }
      toast.error('Failed to update user: ' + error.message)
    },
    onSuccess: () => {
      toast.success('User updated successfully')
    },
    onSettled: (data, error, variables) => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY })
      queryClient.invalidateQueries({ queryKey: ['user', variables.id] })
    },
  })
}

export function useDeleteUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: api.deleteUser,
    onMutate: async (userId: string) => {
      await queryClient.cancelQueries({ queryKey: USERS_QUERY_KEY })

      const previousUsers = queryClient.getQueryData<User[]>(USERS_QUERY_KEY)
      const userToDelete = previousUsers?.find(user => user.id === userId)

      // Optimistically remove user
      queryClient.setQueryData<User[]>(USERS_QUERY_KEY, (old = []) =>
        old.filter((user) => user.id !== userId)
      )

      return { previousUsers, userToDelete }
    },
    onError: (error, userId, context) => {
      if (context?.previousUsers) {
        queryClient.setQueryData(USERS_QUERY_KEY, context.previousUsers)
      }
      toast.error('Failed to delete user: ' + error.message)
    },
    onSuccess: (data, userId, context) => {
      toast.success(`User "${context?.userToDelete?.name}" deleted successfully`)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY })
    },
  })
}

export function useBulkDeleteUsers() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: api.deleteUsers,
    onMutate: async (userIds: string[]) => {
      await queryClient.cancelQueries({ queryKey: USERS_QUERY_KEY })

      const previousUsers = queryClient.getQueryData<User[]>(USERS_QUERY_KEY)
      const usersToDelete = previousUsers?.filter(user => userIds.includes(user.id)) || []

      // Optimistically remove users
      queryClient.setQueryData<User[]>(USERS_QUERY_KEY, (old = []) =>
        old.filter((user) => !userIds.includes(user.id))
      )

      return { previousUsers, usersToDelete }
    },
    onError: (error, userIds, context) => {
      if (context?.previousUsers) {
        queryClient.setQueryData(USERS_QUERY_KEY, context.previousUsers)
      }
      toast.error('Failed to delete users: ' + error.message)
    },
    onSuccess: (data, userIds, context) => {
      const count = context?.usersToDelete?.length || userIds.length
      toast.success(`${count} user${count > 1 ? 's' : ''} deleted successfully`)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY })
    },
  })
}