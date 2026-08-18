"use client";

import { Header } from "@/components/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Users,
  FileText,
  TrendingUp,
  Plus,
  MoreHorizontal,
} from "lucide-react";
import { RevenueChart } from "@/components/revenue-chart";

const stats = [
  {
    title: "Total Revenue",
    value: "$45,231",
    change: "+20.1%",
    trend: "up" as const,
    icon: DollarSign,
    description: "from last month",
  },
  {
    title: "Active Clients",
    value: "2,350",
    change: "+180",
    trend: "up" as const,
    icon: Users,
    description: "new this month",
  },
  {
    title: "Documents",
    value: "12,234",
    change: "+19%",
    trend: "up" as const,
    icon: FileText,
    description: "processed this month",
  },
  {
    title: "Growth Rate",
    value: "573",
    change: "-2.3%",
    trend: "down" as const,
    icon: TrendingUp,
    description: "vs. last quarter",
  },
];

const recentActivity = [
  {
    name: "Olivia Martin",
    initials: "OM",
    action: "Signed contract",
    time: "2 min ago",
    status: "completed" as const,
  },
  {
    name: "Jackson Lee",
    initials: "JL",
    action: "Submitted documents",
    time: "15 min ago",
    status: "pending" as const,
  },
  {
    name: "Isabella Nguyen",
    initials: "IN",
    action: "Scheduled appointment",
    time: "1 hour ago",
    status: "completed" as const,
  },
  {
    name: "William Kim",
    initials: "WK",
    action: "Updated profile",
    time: "3 hours ago",
    status: "completed" as const,
  },
  {
    name: "Sofia Davis",
    initials: "SD",
    action: "Requested review",
    time: "5 hours ago",
    status: "pending" as const,
  },
];

const upcomingTasks = [
  { title: "Review Q3 contracts", due: "Today", priority: "high" as const },
  { title: "Client onboarding call", due: "Tomorrow", priority: "medium" as const },
  { title: "Update billing templates", due: "Wed", priority: "low" as const },
  { title: "Team standup notes", due: "Thu", priority: "medium" as const },
];

export default function DashboardPage() {
  return (
    <>
      <Header title="Dashboard" />
      <div className="flex-1 space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Dashboard
            </h1>
            <p className="text-sm text-muted-foreground">
              Welcome back. Here&apos;s what&apos;s happening today.
            </p>
          </div>
          <Button size="sm">
            <Plus className="mr-1.5 size-4" />
            New Client
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span
                    className={
                      stat.trend === "up"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-600 dark:text-red-400"
                    }
                  >
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="inline size-3 mr-0.5" />
                    ) : (
                      <ArrowDownRight className="inline size-3 mr-0.5" />
                    )}
                    {stat.change}
                  </span>{" "}
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-7">
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
              <CardDescription>
                Monthly revenue for the current year
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RevenueChart />
            </CardContent>
          </Card>

          <Card className="lg:col-span-3">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest client interactions</CardDescription>
              </div>
              <Button variant="ghost" size="icon" className="size-8">
                <MoreHorizontal className="size-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <Avatar className="size-9">
                      <AvatarFallback className="text-xs bg-primary/10 text-primary font-medium">
                        {item.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.action}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <Badge
                        variant={
                          item.status === "completed" ? "secondary" : "outline"
                        }
                        className="text-[10px]"
                      >
                        {item.status}
                      </Badge>
                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        {item.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Tasks</CardTitle>
              <CardDescription>Your schedule for this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingTasks.map((task) => (
                  <div
                    key={task.title}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`size-2 rounded-full ${
                          task.priority === "high"
                            ? "bg-red-500"
                            : task.priority === "medium"
                            ? "bg-amber-500"
                            : "bg-emerald-500"
                        }`}
                      />
                      <span className="text-sm font-medium">{task.title}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {task.due}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Frequently used operations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "New Document", icon: FileText },
                  { label: "Add Client", icon: Users },
                  { label: "Create Invoice", icon: DollarSign },
                  { label: "Schedule Meeting", icon: TrendingUp },
                ].map((action) => (
                  <Button
                    key={action.label}
                    variant="outline"
                    className="h-auto flex-col gap-2 py-4"
                  >
                    <action.icon className="size-5 text-muted-foreground" />
                    <span className="text-xs">{action.label}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
