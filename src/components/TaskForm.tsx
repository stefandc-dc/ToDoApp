"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Task } from "@/types/task"

const formSchema = z.object({
    workPlace: z.string().optional(),
    topic: z.string().min(2, {
        message: "Topic must be at least 2 characters.",
    }),
    statusDescription: z.string().optional(),
    deadline: z.string().optional(),
    nextAction: z.string().optional(),
    priority: z.string().default("Medium"),
    status: z.string().default("Open"),
    weeklyStatusTopic: z.boolean().default(false),
    discussWith: z.string().optional(),
})

interface TaskFormProps {
    task?: Task
    onSubmit: (values: z.infer<typeof formSchema>) => void
    onCancel: () => void
}

export function TaskForm({ task, onSubmit, onCancel }: TaskFormProps) {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema) as any,
        defaultValues: {
            workPlace: task?.workPlace || undefined,
            topic: task?.topic || "",
            statusDescription: task?.statusDescription || undefined,
            deadline: task?.deadline ? new Date(task.deadline).toISOString().split('T')[0] : undefined,
            nextAction: task?.nextAction || undefined,
            priority: task?.priority || "Medium",
            status: task?.status || "Open",
            weeklyStatusTopic: task?.weeklyStatusTopic || false,
            discussWith: task?.discussWith || undefined,
        },
    })

    function handleSubmit(values: z.infer<typeof formSchema>) {
        onSubmit(values)
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="topic"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Topic</FormLabel>
                                <FormControl>
                                    <Input placeholder="Task topic" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="workPlace"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Work Place</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g. P&V" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="statusDescription"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Status Description</FormLabel>
                            <FormControl>
                                <Input placeholder="Description" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="deadline"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Deadline</FormLabel>
                                <FormControl>
                                    <Input type="date" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="nextAction"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Next Action</FormLabel>
                                <FormControl>
                                    <Input placeholder="Next action" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-3 gap-4">
                    <FormField
                        control={form.control}
                        name="priority"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Priority</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select priority" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="High">High</SelectItem>
                                        <SelectItem value="Medium">Medium</SelectItem>
                                        <SelectItem value="Low">Low</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="status"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Status</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select status" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="Open">Open</SelectItem>
                                        <SelectItem value="Closed">Closed</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="discussWith"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Discuss With</FormLabel>
                                <FormControl>
                                    <Input placeholder="Person" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="weeklyStatusTopic"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                                <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>
                                    Weekly Status Topic
                                </FormLabel>
                            </div>
                        </FormItem>
                    )}
                />

                <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={onCancel}>Cancel</Button>
                    <Button type="submit">Save</Button>
                </div>
            </form>
        </Form>
    )
}
