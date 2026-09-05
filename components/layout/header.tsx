"use client"

import { Menu, Bell, Search } from "lucide-react"
import { UserButton, useUser } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  onMenuClick: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  const { user, isLoaded } = useUser()

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background px-6">
      {/* Mobile Menu Toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onMenuClick}
        aria-label="Toggle menu"
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Search - Placeholder for future implementation */}
      <div className="flex-1">
        <Button
          variant="outline"
          className="hidden md:flex w-full max-w-sm justify-start text-muted-foreground hover:text-foreground"
        >
          <Search className="mr-2 h-4 w-4" />
          <span>Search...</span>
        </Button>
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-2">
        {/* Notifications - Placeholder */}
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive" />
        </Button>

        {/* User Menu with Clerk */}
        <div className="flex items-center gap-3">
          {isLoaded && user && (
            <div className="hidden md:flex flex-col items-end">
              <span className="text-sm font-medium">
                {user.firstName} {user.lastName}
              </span>
              <span className="text-xs text-muted-foreground">
                {user.primaryEmailAddress?.emailAddress}
              </span>
            </div>
          )}
          <UserButton
            appearance={{
              elements: {
                avatarBox: "h-10 w-10",
              },
            }}
          />
        </div>
      </div>
    </header>
  )
}
