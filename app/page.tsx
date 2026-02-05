"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { SensorCard } from "@/components/dashboard/sensor-card"
import { CombinedSensorChart } from "@/components/dashboard/combined-sensor-chart"
import { QuickAlerts } from "@/components/dashboard/quick-alerts"
import { LocationPreview } from "@/components/dashboard/location-preview"
import { TimeFilter } from "@/components/dashboard/time-filter"

const temperatureData = [22, 23, 23.5, 24, 24.2, 24, 23.8, 24.1, 24.5]
const gasData = [78, 79, 80, 82, 81, 80, 79, 80, 80]
const humidityData = [60, 61, 62, 61, 62, 62, 61, 62, 62]

export default function OverviewDashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold text-foreground">Overview Dashboard</h1>
          <TimeFilter />
        </div>

        {/* Sensor Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <SensorCard
            type="temperature"
            value={24.5}
            unit="°C"
            change={1.2}
            changeUnit="°C"
            trend="up"
            sparklineData={temperatureData}
          />
          <SensorCard
            type="gas"
            value={80}
            unit="ppm"
            change={0.5}
            changeUnit="ppm"
            trend="down"
            sparklineData={gasData}
          />
          <SensorCard
            type="humidity"
            value={62}
            unit="%"
            change={0.8}
            changeUnit="%"
            trend="up"
            sparklineData={humidityData}
          />
        </div>

        {/* Combined Chart */}
        <CombinedSensorChart />

        {/* Location Preview and Quick Alerts */}
        <div className="grid gap-6 lg:grid-cols-2">
          <LocationPreview />
          <QuickAlerts />
        </div>
      </div>
    </DashboardLayout>
  )
}
