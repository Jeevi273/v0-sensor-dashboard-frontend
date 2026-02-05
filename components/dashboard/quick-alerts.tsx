"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { AlertCircle, AlertTriangle, Info } from "lucide-react"
import { cn } from "@/lib/utils"

interface Alert {
  id: string
  type: "error" | "warning" | "info"
  message: string
  time: string
}

const alerts: Alert[] = [
  {
    id: "1",
    type: "error",
    message: "Temperature sensor 01 reports high variance.",
    time: "2 mins ago",
  },
  {
    id: "2",
    type: "warning",
    message: "Gas levels rising in Sector B.",
    time: "15 mins ago",
  },
  {
    id: "3",
    type: "error",
    message: "Humidity sensor 05 offline.",
    time: "30 mins ago",
  },
  {
    id: "4",
    type: "info",
    message: "New firmware update available for device 12.",
    time: "1 hour ago",
  },
  {
    id: "5",
    type: "warning",
    message: "Device 03 battery low, requires attention.",
    time: "2 hours ago",
  },
]

const iconMap = {
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
}

const colorMap = {
  error: "text-destructive",
  warning: "text-yellow-500",
  info: "text-chart-1",
}

export function QuickAlerts() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Quick Alerts</CardTitle>
        <CardDescription>Immediate issues requiring attention.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.map((alert) => {
            const Icon = iconMap[alert.type]
            const color = colorMap[alert.type]
            return (
              <div key={alert.id} className="flex items-start gap-3">
                <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", color)} />
                <div className="flex-1">
                  <p className="text-sm text-foreground">{alert.message}</p>
                  <p className="text-xs text-muted-foreground">{alert.time}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
