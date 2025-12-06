"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Task } from "@/types/task"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUpDown, MoreHorizontal } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { format } from "date-fns"
import { TaskActions } from "@/components/TaskActions"

export const columns: ColumnDef<Task>[] = [
    {
        accessorKey: "workPlace",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Work Place
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            )
        },
    },
    {
        accessorKey: "topic",
        header: "Topic",
    },
    {
        accessorKey: "statusDescription",
        header: "Status Description",
        cell: ({ row }) => <div className="max-w-[300px] truncate" title={row.getValue("statusDescription") || ""}>{row.getValue("statusDescription")}</div>
    },
    {
        accessorKey: "loggedOn",
        header: "Logged On",
        cell: ({ row }) => format(row.getValue("loggedOn"), "dd/MM/yyyy"),
    },
    {
        accessorKey: "nextActionOn",
        header: "Next Action On",
        cell: ({ row }) => {
            const date = row.getValue("nextActionOn") as Date
            if (!date) return "-"
            return format(date, "dd/MM/yyyy")
        }
    },
    {
        accessorKey: "deadline",
        header: "Deadline",
        cell: ({ row }) => {
            const date = row.getValue("deadline") as Date
            if (!date) return "-"
            return format(date, "dd/MM/yyyy")
        }
    },
    {
        accessorKey: "nextAction",
        header: "Next Action",
        cell: ({ row }) => <div className="max-w-[300px] truncate" title={row.getValue("nextAction") || ""}>{row.getValue("nextAction")}</div>
    },
    {
        accessorKey: "priority",
        header: "Priority",
        cell: ({ row }) => {
            const priority = row.getValue("priority") as string
            return (
                <Badge variant={priority === "High" ? "destructive" : priority === "Medium" ? "default" : "secondary"}>
                    {priority}
                </Badge>
            )
        }
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
            const status = row.getValue("status") as string
            return (
                <Badge variant={status === "Open" ? "outline" : "secondary"} className={status === "Closed" ? "bg-green-100 text-green-800 hover:bg-green-100" : ""}>
                    {status}
                </Badge>
            )
        }
    },
    {
        id: "actions",
        cell: ({ row }) => <TaskActions task={row.original} />
    },
]
