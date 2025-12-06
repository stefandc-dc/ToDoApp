export type Task = {
    id: string
    workPlace: string | null
    topic: string
    statusDescription: string | null
    loggedOn: Date
    nextActionOn: Date | null
    deadline: Date | null
    nextAction: string | null
    priority: string
    status: string
    weeklyStatusTopic: boolean
    discussWith: string | null
}
