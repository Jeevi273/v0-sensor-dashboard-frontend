import Image from "next/image"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export default function LiveLocationPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <h1 className="text-2xl font-bold text-foreground">Live Location Monitoring</h1>

        {/* Main Content */}
        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Map Area */}
          <div className="flex-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border">
              <Image
                src="/images/live-20location.jpg"
                alt="Live map showing sensor locations with markers"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Device Info Panel */}
          <Card className="w-full lg:w-80">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Device Location & Sensor Data</CardTitle>
              <CardDescription>Latest readings for Device Alpha-001</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Latitude:</span>
                  <span className="text-sm font-medium">34.0522° N</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Longitude:</span>
                  <span className="text-sm font-medium">118.2437° W</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Elevation:</span>
                  <span className="text-sm font-medium">100 meters</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Last Updated:</span>
                  <span className="text-sm font-medium">2023-10-27 14:35:01 UTC</span>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Temperature:</span>
                  <span className="text-sm font-medium">25.3 °C</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Humidity:</span>
                  <span className="text-sm font-medium">62%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Battery:</span>
                  <span className="text-sm font-medium">85%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
