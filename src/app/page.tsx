import { Dashboard } from "@/components/Dashboard"
import { getTasks } from "@/app/actions"

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  let data: any[] = []

  // Hack to avoid Prisma connection during build
  if (process.env.npm_lifecycle_event === 'build') {
    console.log("Skipping data fetch during build")
  } else {
    try {
      data = await getTasks()
    } catch (error) {
      console.error("Failed to fetch tasks during render:", error)
    }
  }

  return <Dashboard initialData={data} />
}
