import { useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, Save, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

import { useUser, useCreateUser, useUpdateUser } from '@/hooks/useUsers'
import { userSchema, UserFormData } from '@/lib/validations'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { PhoneInput } from '@/components/ui/phone-input'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function UserFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = !!id

  const { data: user, isLoading: isLoadingUser, error: userError } = useUser(id || '')
  const createUser = useCreateUser()
  const updateUser = useUpdateUser()

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: '',
      email: '',
      phoneNumber: '',
      role: 'Guest',
      active: true,
      bio: '',
      avatar: '',
    },
  })

  const watchedRole = watch('role')
  const watchedActive = watch('active')
  const watchedPhoneNumber = watch('phoneNumber')

  // Load user data for editing
  useEffect(() => {
    if (isEditing && user) {
      reset({
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        active: user.active,
        bio: user.bio,
        avatar: user.avatar || '',
      })
    }
  }, [user, isEditing, reset])

  // Handle 404 error for editing non-existent user
  useEffect(() => {
    if (isEditing && userError && userError.message.includes('not found')) {
      toast.error('User not found. It may have been deleted by another user.')
      navigate('/users')
    }
  }, [userError, isEditing, navigate])

  const onSubmit = async (data: UserFormData) => {
    try {
      if (isEditing) {
        await updateUser.mutateAsync({
          id: id!,
          ...data,
          avatar: data.avatar || undefined,
        })
        navigate('/users')
      } else {
        await createUser.mutateAsync({
          ...data,
          avatar: data.avatar || undefined,
        })
        navigate('/users')
      }
    } catch (error: any) {
      // Handle concurrent modification errors
      if (error.message.includes('not found') && isEditing) {
        toast.error('This user was deleted by another user. Would you like to create a new user instead?', {
          action: {
            label: 'Create New',
            onClick: () => {
              navigate('/users/new')
              // Keep the form data
            },
          },
        })
      }
    }
  }

  if (isEditing && isLoadingUser) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex items-center gap-2">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Loading user...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link to="/users">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">
            {isEditing ? 'Edit User' : 'Create User'}
          </h1>
          <p className="text-muted-foreground">
            {isEditing ? 'Update user information' : 'Add a new user to the system'}
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              {...register('name')}
              placeholder="Enter full name"
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              {...register('email')}
              placeholder="Enter email address"
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phoneNumber">Phone *</Label>
            <PhoneInput
              id="phoneNumber"
              value={watchedPhoneNumber}
              onChange={(value: string | undefined) => setValue('phoneNumber', value || '')}
              placeholder="Enter phone number"
              defaultCountry="US"
            />
            {errors.phoneNumber && (
              <p className="text-sm text-destructive">{errors.phoneNumber.message}</p>
            )}
          </div>

          {/* Avatar URL */}
          <div className="space-y-2">
            <Label htmlFor="avatar">Avatar URL</Label>
            <Input
              id="avatar"
              {...register('avatar')}
              placeholder="Enter avatar image URL"
            />
            {errors.avatar && (
              <p className="text-sm text-destructive">{errors.avatar.message}</p>
            )}
          </div>

          {/* Role */}
          <div className="space-y-2">
            <Label>Role *</Label>
            <Select
              value={watchedRole}
              onValueChange={(value) => setValue('role', value as any)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Guest">Guest</SelectItem>
                <SelectItem value="Admin">Admin</SelectItem>
                <SelectItem value="User">User</SelectItem>
              </SelectContent>
            </Select>
            {errors.role && (
              <p className="text-sm text-destructive">{errors.role.message}</p>
            )}
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="active">Status *</Label>
            <div className="flex items-center space-x-3">
              <Switch
                id="active"
                checked={watchedActive}
                onCheckedChange={(checked) => setValue('active', checked)}
              />
              <Label htmlFor="active" className="text-sm font-normal cursor-pointer">
                {watchedActive ? (
                  <span className="text-green-600 dark:text-green-400 font-medium">Active</span>
                ) : (
                  <span className="text-gray-500 dark:text-gray-400">Inactive</span>
                )}
              </Label>
            </div>
            {errors.active && (
              <p className="text-sm text-destructive">{errors.active.message}</p>
            )}
          </div>
        </div>

        {/* Bio */}
        <div className="space-y-2">
          <Label htmlFor="bio">Bio *</Label>
          <Textarea
            id="bio"
            {...register('bio')}
            placeholder="Enter user bio (10-500 characters)"
            rows={4}
          />
          {errors.bio && (
            <p className="text-sm text-destructive">{errors.bio.message}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 pt-6">
          <Button
            type="submit"
            disabled={isSubmitting || createUser.isPending || updateUser.isPending}
          >
            {(isSubmitting || createUser.isPending || updateUser.isPending) && (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            )}
            <Save className="h-4 w-4 mr-2" />
            {isEditing ? 'Update User' : 'Create User'}
          </Button>
          
          <Button type="button" variant="outline" asChild>
            <Link to="/users">Cancel</Link>
          </Button>
        </div>
      </form>
    </div>
  )
}