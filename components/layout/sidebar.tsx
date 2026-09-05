"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { GraduationCap } from "lucide-react"
import { cn } from "@/lib/utils"
import { navigationConfig, type NavItem, type NavGroup } from "@/lib/navigation"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

interface SidebarProps {
  className?: string
}

function NavItemComponent({ item }: { item: NavItem }) {
  const pathname = usePathname()
  const isActive = pathname === item.href

  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
        "hover:bg-accent hover:text-accent-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isActive
          ? "bg-accent text-accent-foreground font-medium"
          : "text-muted-foreground"
      )}
    >
      <item.icon className="h-5 w-5 shrink-0" />
      <span>{item.title}</span>
      {item.badge !== undefined && item.badge > 0 && (
        <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs text-primary-foreground">
          {item.badge}
        </span>
      )}
    </Link>
  )
}

function NavGroupComponent({ group, isFirst }: { group: NavGroup; isFirst: boolean }) {
  return (
    <div className="space-y-1">
      {!isFirst && <Separator className="my-2" />}
      {group.title && (
        <h3 className="mb-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          {group.title}
        </h3>
      )}
      <nav className="space-y-1">
        {group.items.map((item) => (
          <NavItemComponent key={item.href} item={item} />
        ))}
      </nav>
    </div>
  )
}

export function Sidebar({ className }: SidebarProps) {
  return (
    <div className={cn("flex h-full flex-col border-r bg-background", className)}>
      {/* Logo / Branding */}
      <div className="flex h-16 items-center gap-2 border-b px-6">
        <GraduationCap className="h-6 w-6 text-primary" />
        <div className="flex flex-col">
          <span className="text-sm font-semibold">School Management</span>
          <span className="text-xs text-muted-foreground">System</span>
        </div>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        {navigationConfig.map((group, index) => (
          <NavGroupComponent
            key={group.title || `group-${index}`}
            group={group}
            isFirst={index === 0}
          />
        ))}
      </ScrollArea>
    </div>
  )
}
