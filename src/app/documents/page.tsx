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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Search,
  Upload,
  FileText,
  FileCheck,
  FileClock,
  FileX,
  MoreHorizontal,
  Download,
  Eye,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const documents = [
  {
    id: "DOC-001",
    name: "Purchase Agreement — Martin",
    type: "Contract",
    status: "signed" as const,
    client: "Olivia Martin",
    date: "Aug 15, 2026",
    size: "2.4 MB",
  },
  {
    id: "DOC-002",
    name: "Property Transfer Deed",
    type: "Deed",
    status: "pending" as const,
    client: "Jackson Lee",
    date: "Aug 14, 2026",
    size: "1.8 MB",
  },
  {
    id: "DOC-003",
    name: "Corporate Bylaws Amendment",
    type: "Amendment",
    status: "draft" as const,
    client: "Isabella Nguyen",
    date: "Aug 13, 2026",
    size: "890 KB",
  },
  {
    id: "DOC-004",
    name: "Will and Testament — Kim",
    type: "Testament",
    status: "signed" as const,
    client: "William Kim",
    date: "Aug 12, 2026",
    size: "1.2 MB",
  },
  {
    id: "DOC-005",
    name: "Power of Attorney",
    type: "Authorization",
    status: "pending" as const,
    client: "Sofia Davis",
    date: "Aug 11, 2026",
    size: "560 KB",
  },
  {
    id: "DOC-006",
    name: "Loan Agreement Draft",
    type: "Contract",
    status: "rejected" as const,
    client: "Lucas Brown",
    date: "Aug 10, 2026",
    size: "3.1 MB",
  },
  {
    id: "DOC-007",
    name: "Prenuptial Agreement",
    type: "Contract",
    status: "signed" as const,
    client: "Emma Wilson",
    date: "Aug 9, 2026",
    size: "1.5 MB",
  },
];

const statusConfig = {
  signed: {
    label: "Signed",
    icon: FileCheck,
    className:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800",
  },
  pending: {
    label: "Pending",
    icon: FileClock,
    className:
      "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800",
  },
  draft: {
    label: "Draft",
    icon: FileText,
    className:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800",
  },
  rejected: {
    label: "Rejected",
    icon: FileX,
    className:
      "bg-red-50 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-300 dark:border-red-800",
  },
};

export default function DocumentsPage() {
  return (
    <>
      <Header title="Documents" />
      <div className="flex-1 space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Documents
            </h1>
            <p className="text-sm text-muted-foreground">
              Manage legal documents and contracts.
            </p>
          </div>
          <Button size="sm">
            <Upload className="mr-1.5 size-4" />
            Upload
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          {[
            { label: "Total", count: 12234, icon: FileText },
            { label: "Signed", count: 8420, icon: FileCheck },
            { label: "Pending", count: 2890, icon: FileClock },
            { label: "Drafts", count: 924, icon: FileText },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardDescription>{stat.label}</CardDescription>
                <stat.icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {stat.count.toLocaleString()}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Recent Documents</CardTitle>
                <CardDescription>
                  Latest documents across all clients
                </CardDescription>
              </div>
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search documents..."
                  className="w-64 pl-8 h-9"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Document</TableHead>
                    <TableHead className="hidden sm:table-cell">
                      Type
                    </TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden md:table-cell">
                      Client
                    </TableHead>
                    <TableHead className="hidden lg:table-cell">Date</TableHead>
                    <TableHead className="hidden lg:table-cell text-right">
                      Size
                    </TableHead>
                    <TableHead className="w-10" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {documents.map((doc) => {
                    const status = statusConfig[doc.status];
                    return (
                      <TableRow key={doc.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                              <FileText className="size-4 text-muted-foreground" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">{doc.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {doc.id}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <Badge variant="outline" className="text-xs">
                            {doc.type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={status.className}
                          >
                            {status.label}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-sm">
                          {doc.client}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                          {doc.date}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-sm text-muted-foreground text-right tabular-nums">
                          {doc.size}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              render={
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="size-8"
                                />
                              }
                            >
                              <MoreHorizontal className="size-4" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="mr-2 size-4" />
                                Preview
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Download className="mr-2 size-4" />
                                Download
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
