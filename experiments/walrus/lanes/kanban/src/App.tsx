import { useState } from "react"
import {
  KanbanBoard,
  KanbanCard,
  KanbanCards,
  KanbanHeader,
  KanbanProvider,
} from "@/components/kibo-ui/kanban"

type Task = {
  id: string
  name: string
  column: string
}

const columns = [
  { id: "todo", name: "To do" },
  { id: "doing", name: "In progress" },
  { id: "done", name: "Done" },
]

const initialTasks: Task[] = [
  { id: "task-1", name: "Sketch the column layout", column: "todo" },
  { id: "task-2", name: "Name the statuses", column: "todo" },
  { id: "task-3", name: "Wire drag and drop", column: "doing" },
  { id: "task-4", name: "Check an empty column", column: "done" },
  { id: "task-5", name: "Install the board", column: "done" },
]

export default function App() {
  const [tasks, setTasks] = useState(initialTasks)

  return (
    <main className="flex h-svh flex-col gap-4 bg-background p-4 font-sans text-foreground md:p-6">
      <h1 className="text-base font-semibold">Kanban</h1>
      <KanbanProvider
        className="min-h-0 flex-1"
        columns={columns}
        data={tasks}
        onDataChange={setTasks}
      >
        {(column) => (
          <KanbanBoard id={column.id} key={column.id}>
            <KanbanHeader>{column.name}</KanbanHeader>
            <KanbanCards id={column.id}>
              {(task: Task) => (
                <KanbanCard
                  column={task.column}
                  id={task.id}
                  key={task.id}
                  name={task.name}
                />
              )}
            </KanbanCards>
          </KanbanBoard>
        )}
      </KanbanProvider>
    </main>
  )
}
