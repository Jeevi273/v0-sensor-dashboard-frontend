"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const data = [
  { time: "00:00", temperature: 24, gas: 85, humidity: 58 },
  { time: "03:00", temperature: 23, gas: 86, humidity: 59 },
  { time: "06:00", temperature: 22, gas: 85, humidity: 60 },
  { time: "09:00", temperature: 24, gas: 84, humidity: 58 },
  { time: "12:00", temperature: 26, gas: 86, humidity: 57 },
  { time: "15:00", temperature: 27, gas: 85, humidity: 56 },
  { time: "18:00", temperature: 25, gas: 86, humidity: 58 },
  { time: "21:00", temperature: 24, gas: 85, humidity: 60 },
]

export function CombinedSensorChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Combined Sensor Readings</CardTitle>
        <CardDescription>Recent trends for all active sensors over time.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="temperature"
                name="Temperature (°C)"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="gas"
                name="Gas Levels (ppm)"
                stroke="#ef4444"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="humidity"
                name="Humidity (%)"
                stroke="#14b8a6"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
