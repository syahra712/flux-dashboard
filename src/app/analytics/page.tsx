"use client";

import { Header } from "@/components/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  ArrowUpRight,
  TrendingUp,
  Users,
  FileText,
  Clock,
} from "lucide-react";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Area,
  AreaChart,
} from "recharts";
import { useChartColors } from "@/hooks/use-chart-colors";

const weeklyData = [
  { day: "Mon", clients: 12, documents: 34, revenue: 2400 },
  { day: "Tue", clients: 18, documents: 28, revenue: 3100 },
  { day: "Wed", clients: 15, documents: 42, revenue: 2800 },
  { day: "Thu", clients: 22, documents: 38, revenue: 4200 },
  { day: "Fri", clients: 28, documents: 56, revenue: 5100 },
  { day: "Sat", clients: 8, documents: 12, revenue: 1200 },
  { day: "Sun", clients: 4, documents: 6, revenue: 800 },
];

const monthlyGrowth = [
  { month: "Jan", value: 100 },
  { month: "Feb", value: 115 },
  { month: "Mar", value: 132 },
  { month: "Apr", value: 148 },
  { month: "May", value: 170 },
  { month: "Jun", value: 195 },
  { month: "Jul", value: 220 },
  { month: "Aug", value: 256 },
];

const topClients = [
  { name: "Liam Johnson", revenue: "$22,500", growth: "+12%" },
  { name: "William Kim", revenue: "$15,800", growth: "+8%" },
  { name: "Olivia Martin", revenue: "$12,400", growth: "+15%" },
  { name: "Lucas Brown", revenue: "$11,200", growth: "+5%" },
  { name: "Jackson Lee", revenue: "$8,200", growth: "+22%" },
];

export default function AnalyticsPage() {
  const c = useChartColors();

  const tooltipStyle = {
    backgroundColor: c.cardBg,
    border: `1px solid ${c.border}`,
    borderRadius: "8px",
    fontSize: "12px",
  };

  return (
    <>
      <Header title="Analytics" />
      <div className="flex-1 space-y-6 p-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
          <p className="text-sm text-muted-foreground">
            Track performance metrics and growth trends.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Avg. Response Time",
              value: "1.2h",
              change: "-18%",
              icon: Clock,
            },
            {
              title: "Client Satisfaction",
              value: "98.5%",
              change: "+2.1%",
              icon: Users,
            },
            {
              title: "Documents / Day",
              value: "34",
              change: "+12%",
              icon: FileText,
            },
            {
              title: "Revenue Growth",
              value: "+23%",
              change: "YoY",
              icon: TrendingUp,
            },
          ].map((metric) => (
            <Card key={metric.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {metric.title}
                </CardTitle>
                <metric.icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {metric.change}
                  </span>{" "}
                  improvement
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="clients">Clients</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-7">
              <Card className="lg:col-span-4">
                <CardHeader>
                  <CardTitle>Weekly Activity</CardTitle>
                  <CardDescription>
                    Client interactions and document processing
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={weeklyData}>
                      <XAxis
                        dataKey="day"
                        stroke={c.muted}
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke={c.muted}
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Bar
                        dataKey="clients"
                        fill={c.primary}
                        radius={[4, 4, 0, 0]}
                        name="Clients"
                      />
                      <Bar
                        dataKey="documents"
                        fill={c.chart2}
                        radius={[4, 4, 0, 0]}
                        name="Documents"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="lg:col-span-3">
                <CardHeader>
                  <CardTitle>Top Clients</CardTitle>
                  <CardDescription>By revenue contribution</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topClients.map((client, i) => (
                      <div
                        key={client.name}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium text-muted-foreground w-5">
                            {i + 1}.
                          </span>
                          <span className="text-sm font-medium">
                            {client.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm tabular-nums font-medium">
                            {client.revenue}
                          </span>
                          <Badge
                            variant="secondary"
                            className="text-emerald-700 dark:text-emerald-400 text-[10px]"
                          >
                            <ArrowUpRight className="size-3 mr-0.5" />
                            {client.growth}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Growth Trend</CardTitle>
                <CardDescription>
                  Cumulative client base growth (indexed to Jan = 100)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={monthlyGrowth}>
                    <defs>
                      <linearGradient
                        id="growthGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor={c.primary}
                          stopOpacity={0.2}
                        />
                        <stop
                          offset="100%"
                          stopColor={c.primary}
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="month"
                      stroke={c.muted}
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke={c.muted}
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke={c.primary}
                      strokeWidth={2}
                      fill="url(#growthGradient)"
                      name="Growth Index"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="clients">
            <Card>
              <CardHeader>
                <CardTitle>Client Acquisition</CardTitle>
                <CardDescription>New clients per day this week</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weeklyData}>
                    <XAxis
                      dataKey="day"
                      stroke={c.muted}
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke={c.muted}
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Line
                      type="monotone"
                      dataKey="clients"
                      stroke={c.primary}
                      strokeWidth={2}
                      dot={{ fill: c.primary, r: 4 }}
                      name="New Clients"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents">
            <Card>
              <CardHeader>
                <CardTitle>Document Processing</CardTitle>
                <CardDescription>
                  Documents processed per day this week
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyData}>
                    <XAxis
                      dataKey="day"
                      stroke={c.muted}
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke={c.muted}
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar
                      dataKey="documents"
                      fill={c.chart2}
                      radius={[4, 4, 0, 0]}
                      name="Documents"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
