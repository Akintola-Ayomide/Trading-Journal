"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Bell, User, Menu, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { authClient } from "@/lib/auth-client"

export function Navigation() {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { data: session } = authClient.useSession()

  const navItems = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/trades", label: "Trades" },
    { href: "/insights", label: "Insights" },
    { href: "/profile", label: "Profile" },
  ]

  const isActive = (href: string) => pathname === href

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login")
        }
      }
    })
  }

  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-foreground font-bold">
              TE
            </div>
            <span className="font-bold text-foreground hidden sm:inline">Trader's Edge</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-1">
            {session && navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button variant={isActive(item.href) ? "default" : "ghost"} className="text-foreground">
                  {item.label}
                </Button>
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {session ? (
              <>
                <Button variant="ghost" size="icon" className="text-foreground">
                  <Bell className="w-5 h-5" />
                </Button>
                <div className="hidden md:flex items-center gap-2">
                  <span className="text-sm text-muted-foreground mr-2">{session.user.name}</span>
                  <Button variant="ghost" size="icon" className="text-foreground" onClick={() => router.push('/profile')}>
                    <User className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-foreground text-red-400 hover:text-red-500 hover:bg-red-500/10" onClick={handleSignOut} title="Sign Out">
                    <LogOut className="w-5 h-5" />
                  </Button>
                </div>
              </>
            ) : (
              <div className="hidden md:flex gap-2">
                <Link href="/login">
                  <Button variant="ghost">Sign In</Button>
                </Link>
                <Link href="/signup">
                  <Button>Get Started</Button>
                </Link>
              </div>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-border mt-2 pt-2">
            {session ? (
              <>
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <Button
                      variant={isActive(item.href) ? "default" : "ghost"}
                      className="w-full justify-start text-foreground mb-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Button>
                  </Link>
                ))}
                <Button variant="ghost" className="w-full justify-start text-red-400" onClick={handleSignOut}>
                  Sign Out
                </Button>
              </>
            ) : (
              <div className="flex flex-col gap-2">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">Sign In</Button>
                </Link>
                <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full justify-start">Get Started</Button>
                </Link>
              </div>
            )}

          </div>
        )}
      </div>
    </nav>
  )
}
