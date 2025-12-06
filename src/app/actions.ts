"use server"

import { Task } from "@/types/task"
import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/prisma"

export async function getTasks(): Promise<Task[]> {
    try {
        const tasks = await prisma.task.findMany({
            orderBy: {
                createdAt: "desc",
            },
        })
        return tasks as unknown as Task[]
    } catch (error) {
        console.error("Failed to fetch tasks:", error)
        return []
    }
}

export async function createTask(data: Omit<Task, "id" | "createdAt" | "updatedAt" | "loggedOn">) {
    try {
        const newTask = await prisma.task.create({
            data: {
                ...data,
                loggedOn: new Date(),
                deadline: data.deadline ? new Date(data.deadline) : null,
                nextActionOn: data.nextActionOn ? new Date(data.nextActionOn) : null,
            },
        })
        revalidatePath("/")
        return { success: true, data: newTask }
    } catch (error) {
        console.error("Failed to create task:", error)
        return { success: false, error: "Failed to create task" }
    }
}

export async function updateTask(id: string, data: Partial<Omit<Task, "id" | "createdAt" | "updatedAt">>) {
    try {
        const updateData: any = { ...data }

        if (data.deadline) {
            updateData.deadline = new Date(data.deadline)
        }
        if (data.nextActionOn) {
            updateData.nextActionOn = new Date(data.nextActionOn)
        }

        const updatedTask = await prisma.task.update({
            where: { id },
            data: updateData,
        })
        revalidatePath("/")
        return { success: true, data: updatedTask }
    } catch (error) {
        console.error("Failed to update task:", error)
        return { success: false, error: "Failed to update task" }
    }
}

export async function deleteTask(id: string) {
    try {
        await prisma.task.delete({
            where: { id },
        })
        revalidatePath("/")
        return { success: true }
    } catch (error) {
        console.error("Failed to delete task:", error)
        return { success: false, error: "Failed to delete task" }
    }
}
