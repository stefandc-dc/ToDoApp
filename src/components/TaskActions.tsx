"use client"

import { useState } from "react"
import { Task } from "@/types/task"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Pencil, Trash } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { TaskForm } from "@/components/TaskForm"
import { updateTask, deleteTask } from "@/app/actions"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"

interface TaskActionsProps {
    task: Task
}

export function TaskActions({ task }: TaskActionsProps) {
    const [isEditOpen, setIsEditOpen] = useState(false)
    const router = useRouter()
    const { toast } = useToast()

    const handleUpdate = async (values: any) => {
        const result = await updateTask(task.id, values)
        if (result.success) {
            toast({
                title: "Task updated",
                description: "The task has been successfully updated.",
            })
            setIsEditOpen(false)
            router.refresh()
        } else {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to update task.",
            })
        }
    }

    const handleDelete = async () => {
        const result = await deleteTask(task.id)
        if (result.success) {
            toast({
                title: "Task deleted",
                description: "The task has been successfully deleted.",
            })
            router.refresh()
        } else {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to delete task.",
            })
        }
    }

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => navigator.clipboard.writeText(task.id)}>
                        Copy ID
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setIsEditOpen(true)}>
                        <Pencil className="mr-2 h-4 w-4" /> Edit Task
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleDelete} className="text-red-600">
                        <Trash className="mr-2 h-4 w-4" /> Delete Task
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
                <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                        <DialogTitle>Edit Task</DialogTitle>
                        <DialogDescription>
                            Make changes to your task here. Click save when you're done.
                        </DialogDescription>
                    </DialogHeader>
                    <TaskForm task={task} onSubmit={handleUpdate} onCancel={() => setIsEditOpen(false)} />
                </DialogContent>
            </Dialog>
        </>
    )
}
