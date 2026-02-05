"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Download, Calendar, ChevronDown } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const temperatureData = [
  { date: "Jan 09", value: 23.5 },
  { date: "Jan 12", value: 24.2 },
  { date: "Jan 15", value: 23.8 },
  { date: "Jan 18", value: 24.1 },
  { date: "Jan 21", value: 23.9 },
  { date: "Jan 25", value: 22.5 },
  { date: "Jan 29", value: 21.8 },
  { date: "Feb 01", value: 22.2 },
  { date: "Feb 05", value: 21.6 },
]

const rawSensorData = [
  { timestamp: "2026-01-07 10:21:58", value: 22.84, status: "Normal" },
  { timestamp: "2026-01-08 10:21:58", value: 23, status: "Normal" },
  { timestamp: "2026-01-09 10:21:58", value: 23.82, status: "Normal" },
  { timestamp: "2026-01-10 10:21:58", value: 24.76, status: "Normal" },
  { timestamp: "2026-01-11 10:21:58", value: 24.38, status: "Normal" },
]

const timeRanges = [
  { label: "24 Hours", value: "24h" },
  { label: "7 Days", value: "7d" },
  { label: "30 Days", value: "30d" },
]

export default function SensorDetailPage() {
  const [selectedRange, setSelectedRange] = useState("7d")
  const [isDataOpen, setIsDataOpen] = useState(true)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <h1 className="text-2xl font-bold text-foreground">Sensor Detail: Temperature Sensor</h1>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <Select defaultValue="temperature">
            <SelectTrigger className="w-44">
              <SelectValue placeholder="Select sensor" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="temperature">Temperature Sensor</SelectItem>
              <SelectItem value="humidity">Humidity Sensor</SelectItem>
              <SelectItem value="gas">Gas Sensor</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center gap-1">
            {timeRanges.map((range) => (
              <Button
                key={range.value}
                variant={selectedRange === range.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedRange(range.value)}
              >
                {range.label}
              </Button>
            ))}
          </div>

          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Calendar className="h-4 w-4" />
            Jan 07, 2026 - Feb 05, 2026
          </Button>

          <Button className="ml-auto gap-2">
            <Download className="h-4 w-4" />
            Export to CSV
          </Button>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Sensor Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Sensor Overview</CardTitle>
              <CardDescription>Current status and details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Current Value:</span>
                <span className="text-2xl font-bold text-primary">21.6°C</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status:</span>
                <span className="font-medium text-primary">Normal</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Last Updated:</span>
                <span className="text-sm font-medium">Feb 05, 10:21:58</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Location:</span>
                <span className="text-sm font-medium">Building A, Floor 3</span>
              </div>
            </CardContent>
          </Card>

          {/* Temperature Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Temperature Readings Over Time</CardTitle>
              <CardDescription>Trend for the selected period (Jan 07 - Feb 05)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={temperatureData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                    <YAxis domain={[20, 28]} stroke="#6b7280" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => [`${value}°C`, "Temperature"]}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Raw Sensor Data */}
        <Collapsible open={isDataOpen} onOpenChange={setIsDataOpen}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">View Raw Sensor Data</CardTitle>
                  <ChevronDown className={`h-5 w-5 transition-transform ${isDataOpen ? "rotate-180" : ""}`} />
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Value (°C)</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rawSensorData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-mono text-sm">{row.timestamp}</TableCell>
                        <TableCell>{row.value}</TableCell>
                        <TableCell className="font-medium text-primary">{row.status}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>
      </div>
    </DashboardLayout>
  )
}
