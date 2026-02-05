"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Thermometer, Wind, Droplets, TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface SensorCardProps {
  type: "temperature" | "gas" | "humidity"
  value: number
  unit: string
  change: number
  changeUnit: string
  trend: "up" | "down"
  sparklineData: number[]
}

const iconMap = {
  temperature: Thermometer,
  gas: Wind,
  humidity: Droplets,
}

const labelMap = {
  temperature: "Temperature",
  gas: "Gas Levels",
  humidity: "Humidity",
}

const colorMap = {
  temperature: "text-chart-1",
  gas: "text-chart-3",
  humidity: "text-chart-5",
}

const sparklineColorMap = {
  temperature: "#3b82f6",
  gas: "#ef4444",
  humidity: "#14b8a6",
}

export function SensorCard({
  type,
  value,
  unit,
  change,
  changeUnit,
  trend,
  sparklineData,
}: SensorCardProps) {
  const Icon = iconMap[type]
  const label = labelMap[type]
  const color = colorMap[type]
  const sparklineColor = sparklineColorMap[type]

  // Generate SVG path for sparkline
  const max = Math.max(...sparklineData)
  const min = Math.min(...sparklineData)
  const range = max - min || 1
  const width = 140
  const height = 40
  const points = sparklineData
    .map((d, i) => {
      const x = (i / (sparklineData.length - 1)) * width
      const y = height - ((d - min) / range) * height
      return `${x},${y}`
    })
    .join(" ")

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-6">
        <div className="flex flex-col items-center">
          <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
            {label}
            <Icon className="h-4 w-4" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className={cn("text-4xl font-bold", color)}>{value}</span>
            <span className="text-lg text-muted-foreground">{unit}</span>
          </div>
          <div
            className={cn(
              "mt-1 flex items-center gap-1 text-sm",
              trend === "up" ? "text-primary" : "text-destructive"
            )}
          >
            {trend === "up" ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            <span>
              {change} {changeUnit} from last hour
            </span>
          </div>
          <div className="mt-4 h-10 w-36">
            <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full">
              <polyline
                fill="none"
                stroke={sparklineColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
              />
            </svg>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
