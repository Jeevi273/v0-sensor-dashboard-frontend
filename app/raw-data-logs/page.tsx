"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Download, Calendar, Search, ChevronLeft, ChevronRight } from "lucide-react"

const logsData = [
  { timestamp: "2026-02-05 10:21:28", deviceId: "DEV-004", sensorType: "Gas", value: 9.04, units: "ppm" },
  { timestamp: "2026-02-05 10:21:28", deviceId: "DEV-005", sensorType: "Gas", value: 2.65, units: "ppm" },
  { timestamp: "2026-02-05 10:21:28", deviceId: "DEV-001", sensorType: "Humidity", value: 13.61, units: "%" },
  { timestamp: "2026-02-05 10:21:28", deviceId: "DEV-004", sensorType: "Temperature", value: 81.26, units: "°C" },
  { timestamp: "2026-02-05 10:21:28", deviceId: "DEV-001", sensorType: "Temperature", value: 14.08, units: "°C" },
  { timestamp: "2026-02-05 10:21:28", deviceId: "DEV-001", sensorType: "Pressure", value: 64.64, units: "kPa" },
  { timestamp: "2026-02-05 10:21:28", deviceId: "DEV-004", sensorType: "Humidity", value: 67.61, units: "%" },
]

export default function RawDataLogsPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = 8
  const totalEntries = 50

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <h1 className="text-2xl font-bold text-foreground">Raw Data Logs</h1>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <Select defaultValue="all">
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="temperature">Temperature</SelectItem>
              <SelectItem value="humidity">Humidity</SelectItem>
              <SelectItem value="gas">Gas</SelectItem>
              <SelectItem value="pressure">Pressure</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" className="gap-2 bg-transparent">
            <Calendar className="h-4 w-4" />
            Date Range
          </Button>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search logs..." className="w-48 pl-9" />
          </div>

          <Button className="ml-auto gap-2">
            <Download className="h-4 w-4" />
            Download Data
          </Button>
        </div>

        {/* Data Table */}
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Device ID</TableHead>
                  <TableHead>Sensor Type</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Units</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logsData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-mono text-sm">{row.timestamp}</TableCell>
                    <TableCell className="font-mono">{row.deviceId}</TableCell>
                    <TableCell>{row.sensorType}</TableCell>
                    <TableCell>{row.value}</TableCell>
                    <TableCell>{row.units}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages} ({totalEntries} entries)
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="gap-1"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
