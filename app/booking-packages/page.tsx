import { Suspense } from "react"
import type { Metadata } from "next"
import Image from "next/image"
import { connection } from "next/server"
import { Clock, Scissors, Tag } from "lucide-react"

import { SiteHeader } from "@/components/site-header"

export const metadata: Metadata = {
  title: "Booking Packages — DreamSalon",
  description: "Browse our curated salon packages and find your next appointment.",
}

type BookingPackage = {
  _id?: string
  id?: string
  title?: string
  name?: string
  category?: string
  description?: string
  image?: string
  price?: number
  duration?: string
}

type BookingPackagesResult = {
  packages: BookingPackage[]
  error: string | null
}

const bookingPackagesApiUrl = process.env.BACKEND_URL ?? "http://localhost:8000"

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price)
}

async function getBookingPackages(): Promise<BookingPackagesResult> {
  try {
    const response = await fetch(`${bookingPackagesApiUrl}/booking-packages`, {
      headers: { Accept: "application/json" },
    })

    if (!response.ok) {
      throw new Error(`Booking packages request failed with status ${response.status}`)
    }

    const data = (await response.json()) as { packages?: BookingPackage[] }

    return {
      packages: Array.isArray(data.packages) ? data.packages : [],
      error: null,
    }
  } catch (error) {
    console.error("[booking-packages] failed to load packages:", error)
    return {
      packages: [],
      error: "We couldn't load the booking packages right now. Please try again shortly.",
    }
  }
}

async function BookingPackagesGrid() {
  await connection()
  const { packages, error } = await getBookingPackages()

  if (error) {
    return (
      <div className="mt-12 rounded-sm border border-dashed border-white/15 bg-white/[0.02] px-6 py-14 text-center">
        <Scissors className="mx-auto size-8 text-brand" aria-hidden="true" />
        <h2 className="mt-4 font-heading text-2xl font-semibold">Packages unavailable</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white/45">{error}</p>
      </div>
    )
  }

  if (packages.length === 0) {
    return (
      <div className="mt-12 rounded-sm border border-dashed border-white/15 bg-white/[0.02] px-6 py-14 text-center">
        <Scissors className="mx-auto size-8 text-brand" aria-hidden="true" />
        <h2 className="mt-4 font-heading text-2xl font-semibold">No packages available yet</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white/45">
          New booking packages will appear here as soon as they are added.
        </p>
      </div>
    )
  }

  return (
    <div className="mt-12">
      <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-white/35 uppercase">
        {packages.length} packages available
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {packages.map((pkg, index) => {
          const title = pkg.title ?? pkg.name ?? "Untitled package"
          const category = pkg.category ?? "Salon package"
          const key = pkg.id ?? pkg._id ?? `${title}-${index}`
          const price = typeof pkg.price === "number" ? formatPrice(pkg.price) : null

          return (
            <article
              key={key}
              className="group flex flex-col overflow-hidden rounded-sm border border-white/10 bg-white/[0.035] transition-colors duration-300 hover:border-brand/50 hover:bg-white/[0.05]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
                {pkg.image ? (
                  <Image
                    src={pkg.image}
                    alt={title}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover brightness-90 transition duration-700 ease-out group-hover:scale-105 group-hover:brightness-100"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(222,91,21,0.28),transparent_55%)]" />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />

                <span className="absolute top-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.14em] text-white/80 uppercase backdrop-blur">
                  {category}
                </span>

                {price ? (
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-white shadow-lg shadow-black/30">
                    <Tag className="size-3.5" aria-hidden="true" />
                    {price}
                  </span>
                ) : null}
              </div>

              <div className="flex flex-1 flex-col gap-3 p-5">
                <div>
                  <span className="mb-2 block h-0.5 w-8 bg-brand transition-all duration-300 group-hover:w-12" />
                  <h2 className="font-heading text-xl leading-tight font-semibold tracking-wide text-white">
                    {title}
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-white/50">
                  {pkg.description ?? "Package details will be available soon."}
                </p>

                <div className="mt-auto flex items-center gap-2 border-t border-white/10 pt-3 text-xs text-white/45">
                  <Clock className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
                  <span>{pkg.duration ?? "Flexible timing"}</span>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

function BookingPackagesSkeleton() {
  return (
    <div className="mt-12">
      <div className="h-3 w-32 animate-pulse rounded bg-white/10" />
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-sm border border-white/10 bg-white/[0.03]"
          >
            <div className="aspect-[4/3] animate-pulse bg-white/[0.06]" />
            <div className="space-y-3 p-5">
              <div className="h-4 w-2/3 animate-pulse rounded bg-white/10" />
              <div className="h-3 w-full animate-pulse rounded bg-white/[0.07]" />
              <div className="h-3 w-4/5 animate-pulse rounded bg-white/[0.07]" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-white/[0.07]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function BookingPackagesPage() {
  return (
    <main className="relative min-h-svh overflow-hidden bg-[#0b0a09] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgba(222,91,21,0.16),transparent_45%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <SiteHeader />

      <section className="relative mx-auto w-full max-w-[1400px] px-5 pt-28 pb-20 sm:px-8 lg:pt-32">
        <div className="max-w-3xl">
          <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-brand uppercase">
            DreamSalon services
          </p>
          <h1 className="mt-3 font-heading text-5xl leading-[0.95] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Booking <span className="text-brand">Packages</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/50 sm:text-base">
            Choose from our curated salon packages, each designed around a complete grooming
            experience. Browse the options below and pick the one that fits your next visit.
          </p>
        </div>

        <Suspense fallback={<BookingPackagesSkeleton />}>
          <BookingPackagesGrid />
        </Suspense>
      </section>
    </main>
  )
}
