"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CalendarDays, ChevronDown, LogOut, Menu, User } from "lucide-react"
import { cn } from "cn"

import { authClient, useSession } from "@/lib/auth-client"
import { Logo } from "@/components/logo"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const navItems = [
  {
    label: "Home",
    href: "/",
    active: true,
    links: [
      { label: "Overview", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Testimonials", href: "/testimonials" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    active: false,
    links: [
      { label: "Haircut & Styling", href: "/services" },
      { label: "Beard Grooming", href: "/services" },
      { label: "Hair Coloring", href: "/services" },
      { label: "Facial & Spa", href: "/services" },
    ],
  },
  {
    label: "Booking",
    href: "/booking-packages",
    active: false,
    links: [
      { label: "Book Appointment", href: "/booking-packages" },
      { label: "Our Barbers", href: "/team" },
      { label: "Opening Hours", href: "/hours" },
    ],
  },
  {
    label: "Shop",
    href: "/shop",
    active: false,
    links: [
      { label: "Hair Products", href: "/shop" },
      { label: "Beard Care", href: "/shop" },
      { label: "Gift Cards", href: "/shop" },
    ],
  },
  {
    label: "Pages",
    href: "/pages",
    active: false,
    links: [
      { label: "Gallery", href: "/gallery" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
  },
] as const

const menuSurface =
  "w-auto min-w-48 rounded-md border border-white/10 bg-[#121110] p-1.5 text-white shadow-2xl shadow-black/60 ring-0"

const menuItem =
  "rounded-sm px-2.5 py-2 text-[0.82rem] text-white/70 focus:bg-brand/15 focus:text-white data-highlighted:bg-brand/15 data-highlighted:text-white"

function DesktopNav() {
  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
      {navItems.map((item) => (
        <DropdownMenu key={item.label}>
          <DropdownMenuTrigger
            className={cn(
              "group flex items-center gap-1.5 rounded-sm py-2 text-[0.9rem] font-medium text-white/85 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white/30",
                    item.active && "text-brand hover:text-brand-hover"
            )}
          >
            {item.label}
            <ChevronDown className="size-3.5 transition-transform duration-200 group-data-popup-open:rotate-180" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className={menuSurface}>
            <DropdownMenuGroup>
              <DropdownMenuLabel className="px-2.5 text-[0.65rem] font-semibold tracking-[0.18em] text-white/35 uppercase">
                {item.label}
              </DropdownMenuLabel>
              {item.links.map((link) => (
                <DropdownMenuItem
                  key={link.label}
                  render={<a href={link.href} />}
                  className={menuItem}
                >
                  {link.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </nav>
  )
}

function AuthLinks() {
  return (
    <>
      <Link
        href="/signin"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "h-9 rounded-sm border border-white/15 px-2.5 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white sm:h-10 sm:px-4 sm:text-sm"
        )}
      >
        Sign In
      </Link>
      <Link
        href="/signup"
        className={cn(
          buttonVariants(),
          "h-9 rounded-sm bg-brand px-2.5 text-xs font-semibold text-white hover:bg-brand-hover sm:h-10 sm:px-4 sm:text-sm"
        )}
      >
        Sign Up
      </Link>
    </>
  )
}

function AccountButtons() {
  const { data: session, isPending } = useSession()
  const router = useRouter()

  if (isPending) {
    return (
      <div className="h-9 w-[118px] animate-pulse rounded-sm bg-white/10 sm:h-10" />
    )
  }

  if (!session) {
    return <AuthLinks />
  }

  const name = session.user.name?.trim() || session.user.email
  const initials =
    name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "D"

  async function handleSignOut() {
    await authClient.signOut()
    router.replace("/")
    router.refresh()
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="group flex items-center gap-2 rounded-sm p-1 text-sm text-white/80 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white/30">
        <span className="grid size-8 place-items-center rounded-full bg-brand text-xs font-bold text-white uppercase">
          {initials}
        </span>
        <span className="hidden max-w-24 truncate sm:inline">{name}</span>
        <ChevronDown className="size-3.5 transition-transform group-data-popup-open:rotate-180" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className={menuSurface}>
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2.5 text-[0.65rem] font-semibold tracking-[0.18em] text-white/35 uppercase">
            Account
          </DropdownMenuLabel>
          <div className="truncate px-2.5 pb-1.5 text-xs text-white/45">
            {session.user.email}
          </div>
          <DropdownMenuItem
            render={<Link href="/profile" />}
            className={cn(menuItem, "cursor-pointer")}
          >
            <User className="size-3.5" />
            View Profile
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={handleSignOut}
            className={cn(menuItem, "cursor-pointer")}
          >
            <LogOut className="size-3.5" />
            Logout
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label="Open menu"
            className="size-10 text-white/85 hover:bg-white/10 hover:text-white lg:hidden"
          />
        }
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-[85%] border-white/10 bg-[#0d0c0b] text-white sm:max-w-sm"
      >
        <SheetHeader className="pb-4">
          <SheetTitle className="sr-only">Main menu</SheetTitle>
          <Logo />
        </SheetHeader>
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-3">
          {navItems.map((item) => (
            <SheetClose
              key={item.label}
              render={
                <a
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between rounded-sm border-b border-white/5 px-2 py-3.5 font-heading text-lg font-medium text-white/85 transition-colors hover:text-white",
              item.active && "text-brand hover:text-brand-hover"
                  )}
                />
              }
            >
              {item.label}
            </SheetClose>
          ))}
        </nav>
        <div className="mt-auto border-t border-white/10 p-4">
          <p className="mb-3 text-xs tracking-[0.18em] text-white/35 uppercase">
            Mon – Sun · 9:30 AM – 9:30 PM
          </p>
          <SheetClose
            render={
              <a
                href="/booking-packages"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 w-full rounded-sm bg-brand font-semibold text-white hover:bg-brand-hover"
                )}
              />
            }
          >
            <CalendarDays className="size-4" />
            Book Appointment
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-transparent" />
      <div className="relative mx-auto flex h-20 w-full max-w-[1440px] items-center px-5 sm:px-8 lg:px-10">
        <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-3">
          <div className="flex items-center">
            <MobileMenu />
            <DesktopNav />
          </div>
          <Logo />
          <div className="flex items-center justify-end gap-1.5 sm:gap-2">
            <AccountButtons />
          </div>
        </div>
      </div>
    </header>
  )
}
