"use client"

import { useState } from "react"
import { Task } from "@/types/task"
import { DataTable } from "@/components/ui/data-table"
import { columns } from "@/app/columns"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { TaskForm } from "@/components/TaskForm"
import { CsvImporter } from "@/components/CsvImporter"
import { createTask } from "@/app/actions"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"

interface DashboardProps {
    initialData: Task[]
}

export function Dashboard({ initialData }: DashboardProps) {
    const [isOpen, setIsOpen] = useState(false)
    const router = useRouter()
    const { toast } = useToast()

    const handleCreateTask = async (values: any) => {
        const result = await createTask(values)
        if (result.success) {
            toast({
                title: "Task created",
                description: "The task has been successfully created.",
            })
            setIsOpen(false)
            router.refresh()
        } else {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to create task.",
            })
        }
    }

    return (
        <div className="container mx-auto py-10">
            <div className="flex justify-between items-center mb-5">
                <h1 className="text-2xl font-bold">Tasks Overview</h1>
                <div className="flex gap-2">
                    <CsvImporter />
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <Plus className="mr-2 h-4 w-4" /> Add Task
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[600px]">
                            <DialogHeader>
                                <DialogTitle>Add New Task</DialogTitle>
                                <DialogDescription>
                                    Create a new task for your list. Click save when you're done.
                                </DialogDescription>
                            </DialogHeader>
                            <TaskForm onSubmit={handleCreateTask} onCancel={() => setIsOpen(false)} />
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
            <DataTable columns={columns} data={initialData} />
        </div>
    )
}
