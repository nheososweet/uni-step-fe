import { api } from '@/lib/axios'
import type { ApiResponse, PaginatedResponse, PaginationParams } from '@/types'
import type { User } from '../types'
import type { CreateUserInput, UpdateUserInput } from '../schemas/user.schema'

export const userService = {
  getAll: (params?: PaginationParams) =>
    api.get<ApiResponse<PaginatedResponse<User>>>('/users', { params }),

  getById: (id: string) =>
    api.get<ApiResponse<User>>(`/users/${id}`),

  create: (data: CreateUserInput) =>
    api.post<ApiResponse<User>>('/users', data),

  update: (id: string, data: UpdateUserInput) =>
    api.patch<ApiResponse<User>>(`/users/${id}`, data),

  remove: (id: string) =>
    api.delete<ApiResponse<null>>(`/users/${id}`),
}
