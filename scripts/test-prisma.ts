import { prisma } from "../src/lib/prisma"

async function main() {
    try {
        console.log("Attempting to connect to DB...")
        const tasks = await prisma.task.findMany()
        console.log("Successfully connected. Tasks found:", tasks.length)
    } catch (e) {
        console.error("Connection failed:", e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
