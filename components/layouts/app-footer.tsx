import { siteConfig } from '@/config/site'

export function AppFooter() {
  return (
    <footer className="border-t py-4 text-center text-xs text-muted-foreground">
      &copy; {new Date().getFullYear()} {siteConfig.name}
    </footer>
  )
}
