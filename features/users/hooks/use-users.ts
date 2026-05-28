'use client'

import { useQuery } from '@tanstack/react-query'
import type { PaginationParams } from '@/types'
import { userService } from '../services/user.service'

export const userKeys = {
  all: ['users'] as const,
  list: (params?: PaginationParams) => [...userKeys.all, 'list', params] as const,
  detail: (id: string) => [...userKeys.all, 'detail', id] as const,
}

export function useUsers(params?: PaginationParams) {
  return useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => userService.getAll(params),
  })
}

export function useUser(id: string) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => userService.getById(id),
    enabled: !!id,
  })
}
