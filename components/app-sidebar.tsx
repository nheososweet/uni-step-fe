'use client'

import * as React from 'react'
import {
  BookOpen,
  LayoutDashboard,
  Map,
  Target,
  User,
  Settings2,
  GraduationCap,
  FileQuestion,
  Users,
  Library,
  BarChart3,
} from 'lucide-react'
import { NavMain } from '@/components/nav-main'
import { NavUser } from '@/components/nav-user'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from '@/components/ui/sidebar'

// ─── Student nav ───────────────────────────────────────────────────────────
const studentNav = [
  {
    title: 'Tổng quan',
    url: '/demo',
    icon: <LayoutDashboard />,
    isActive: true,
    items: [],
  },
  {
    title: 'Bài học',
    url: '/demo/lessons',
    icon: <BookOpen />,
    items: [],
  },
  {
    title: 'Luyện tập',
    url: '/demo/practice',
    icon: <Target />,
    items: [],
  },
  {
    title: 'Lộ trình',
    url: '/demo/roadmap',
    icon: <Map />,
    items: [],
  },
  {
    title: 'Hồ sơ',
    url: '/demo/profile',
    icon: <User />,
    items: [],
  },
]

// ─── Admin nav ─────────────────────────────────────────────────────────────
const adminNav = [
  {
    title: 'Tổng quan',
    url: '/admin',
    icon: <BarChart3 />,
    isActive: false,
    items: [],
  },
  {
    title: 'Nội dung',
    url: '/admin/content',
    icon: <Library />,
    items: [
      { title: 'Môn học', url: '/admin/content/subjects' },
      { title: 'Chương', url: '/admin/content/topics' },
      { title: 'Bài học', url: '/admin/content/lessons' },
      { title: 'Câu hỏi', url: '/admin/content/questions' },
    ],
  },
  {
    title: 'Câu hỏi',
    url: '/admin/questions',
    icon: <FileQuestion />,
    items: [],
  },
  {
    title: 'Học sinh',
    url: '/admin/students',
    icon: <Users />,
    items: [],
  },
  {
    title: 'Cài đặt',
    url: '/admin/settings',
    icon: <Settings2 />,
    items: [],
  },
]

type Role = 'student' | 'admin'

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  role?: Role
}

export function AppSidebar({ role = 'student', ...props }: AppSidebarProps) {
  const isAdmin = role === 'admin'
  const navItems = isAdmin ? adminNav : studentNav

  const user = isAdmin
    ? { name: 'Nguyễn Văn Tân', email: 'tannv@sphinxjsc.com', avatar: '' }
    : { name: 'Linh', email: 'linh@unistep.app', avatar: '' }

  return (
    <Sidebar collapsible="icon" {...props}>
      {/* ── Header: Logo + role badge ── */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href={isAdmin ? '/admin' : '/demo'}>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
                  U
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="font-semibold">UniStep</span>
                  <span className="text-xs text-muted-foreground">
                    {isAdmin ? 'Quản trị viên' : 'Học sinh'}
                  </span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* ── Nav items ── */}
      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>

      {/* ── Footer: user info + XP (student only) ── */}
      <SidebarFooter>
        {!isAdmin && (
          <div className="mx-2 mb-1 flex items-center gap-2.5 rounded-lg bg-amber-50 px-3 py-2.5 dark:bg-amber-950/30 group-data-[collapsible=icon]:hidden">
            <span className="text-base">⭐</span>
            <div className="min-w-0">
              <p className="text-xs font-semibold">1,240 XP</p>
              <p className="text-xs text-muted-foreground">+120 hôm nay · 🔥 5 ngày</p>
            </div>
          </div>
        )}
        <NavUser user={user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
