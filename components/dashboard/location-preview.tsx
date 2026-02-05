"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Settings } from "lucide-react"

export function LocationPreview() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Live Location Preview</CardTitle>
        <CardDescription>Current deployment areas of active sensors.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-video overflow-hidden rounded-lg">
          <Image
            src="/images/live-20location.jpg"
            alt="Map showing sensor locations"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Settings className="h-4 w-4" />
            <span>3 devices online</span>
          </div>
          <Link href="/live-location" className="text-sm font-medium text-primary hover:underline">
            View Full Map
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
