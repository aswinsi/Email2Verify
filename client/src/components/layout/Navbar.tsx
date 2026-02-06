import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Loader2,
  Menu,
  X,
  ShieldCheck,
  LayoutDashboard,
  Zap,
  LogOut,
  User as UserIcon,
  MailSearch,
} from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const { user, isLoading, login, logout, isLoggingIn } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const navLinks = [
    { href: "/", label: "Verify Now" },
    { href: "/bulk", label: "Upload CSV" },
    { href: "/pricing", label: "Pricing" },
  ];

  const isAuthenticated = !!user;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 font-display text-xl font-bold hover:opacity-90 transition-opacity"
          >
            <img src="/logo.png" alt="Email2Verify" className="h-8 w-8" />
            <span className="text-blue-500">
              Email<span className="text-lime-600">2Verify</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {/* Tools Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-sm font-medium">
                  Tools
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="mt-2">
                <Link href="/">
                  <DropdownMenuItem className="cursor-pointer bg-blue-200">
                    Single Email Verification
                  </DropdownMenuItem>
                </Link>
                <Link href="/bulk">
                  <DropdownMenuItem className="cursor-pointer bg-lime-200">
                    Bulk Email Verification
                  </DropdownMenuItem>
                </Link>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* ✅ Pricing (separate now) */}
            <Link href="/pricing">
              <Button
                variant={location === "/pricing" ? "secondary" : "ghost"}
                className="text-sm font-medium"
              >
                Pricing
              </Button>
            </Link>

            {/* ✅ Docs dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-sm font-medium">
                  Resources
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="start">
                <Link href="/docs">
                  <DropdownMenuItem>API Docs</DropdownMenuItem>
                </Link>
                <Link href="/how-it-works">
                  <DropdownMenuItem>How It Works</DropdownMenuItem>
                </Link>
                <Link href="/contact">
                  <DropdownMenuItem>Contact</DropdownMenuItem>
                </Link>
                <DropdownMenuSeparator />
                <Link href="/terms">
                  <DropdownMenuItem>Terms</DropdownMenuItem>
                </Link>
                <Link href="/about">
                  <DropdownMenuItem>About</DropdownMenuItem>
                </Link>
                <Link href="/privacy">
                  <DropdownMenuItem>Privacy</DropdownMenuItem>
                </Link>
              </DropdownMenuContent>
            </DropdownMenu>

            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            ) : isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link href="/dashboard">
                  <Button
                    variant={location === "/dashboard" ? "secondary" : "ghost"}
                    className="flex items-center gap-2"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Button>
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="relative h-9 w-9 rounded-full ring-offset-background transition-all hover:ring-2 hover:ring-primary/20"
                    >
                      <Avatar className="h-9 w-9 bg-lime-200 border border-lime-300 ring-1 ring-lime-300/40">
                        <AvatarImage
                          src={`https://api.dicebear.com/9.x/croodles/svg?seed=${user.email}`}
                        />
                        <AvatarFallback className="bg-lime-200 text-slate-900">
                          {user.email[0].toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 mt-2">
                    <div className="flex items-center justify-start gap-2 p-2">
                      <div className="flex flex-col space-y-1 leading-none">
                        <p className="font-medium text-sm truncate max-w-[180px]">
                          {user.email}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {user.credits} credits left
                        </p>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <Link href="/dashboard">
                      <DropdownMenuItem className="cursor-pointer">
                        <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                      </DropdownMenuItem>
                    </Link>
                    <Link href="/bulk">
                      <DropdownMenuItem className="cursor-pointer">
                        <Zap className="mr-2 h-4 w-4" /> Bulk Verification
                      </DropdownMenuItem>
                    </Link>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="text-destructive cursor-pointer"
                      onClick={() => logout()}
                    >
                      <LogOut className="mr-2 h-4 w-4" /> Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <Button
                onClick={() => login()}
                disabled={isLoggingIn}
                className="
          h-11 px-6
          flex items-center justify-center gap-3

          bg-lime-200 text-slate-900
          border border-border

          shadow-[2px_3px_0_0_rgba(0,0,0,0.25)]
          active:translate-x-[1px]
          active:translate-y-[2px]
          active:shadow-[1px_2px_0_0_rgba(0,0,0,0.25)]

          disabled:opacity-60
          transition-all
        "
              >
                {isLoggingIn ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <img src="/google.svg" alt="Google" className="h-4 w-4" />
                )}
                <span className="font-medium">Sign in with Google</span>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t bg-background p-4 space-y-4 shadow-lg animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-sm font-medium py-2 text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          {/* Mobile Resources (Collapsible) */}
          <div className="border-t pt-4">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Resources
            </p>
            <Link
              href="/docs"
              className="block text-sm font-medium py-2 text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              API Docs
            </Link>
            <Link
              href="/how-it-works"
              className="block text-sm font-medium py-2 text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              How it Works
            </Link>
          </div>

          <div className="pt-2 border-t">
            {isAuthenticated ? (
              <div className="space-y-2">
                <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                  <Button className="w-full justify-start" variant="outline">
                    <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                  </Button>
                </Link>
                <Link href="/bulk" onClick={() => setIsOpen(false)}>
                  <Button className="w-full justify-start" variant="outline">
                    <Zap className="mr-2 h-4 w-4" /> Bulk Verification
                  </Button>
                </Link>
                <Button
                  variant="destructive"
                  className="w-full justify-start"
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                >
                  <LogOut className="mr-2 h-4 w-4" /> Log out
                </Button>
              </div>
            ) : (
              <Button
                className="
              h-11 w-full
              flex items-center justify-center gap-3

              bg-lime-200 text-slate-900
              border border-border

              shadow-[2px_3px_0_0_rgba(0,0,0,0.25)]
              active:translate-x-[1px]
              active:translate-y-[2px]
              active:shadow-[1px_2px_0_0_rgba(0,0,0,0.25)]

              disabled:opacity-60
              transition-all
            "
                onClick={() => {
                  login();
                  setIsOpen(false);
                }}
                disabled={isLoggingIn}
              >
                {isLoggingIn ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <img src="/google.svg" alt="Google" className="h-4 w-4" />
                )}
                <span className="font-medium">Sign in with Google</span>
              </Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
