import { FC } from "react"
import { List } from "@mui/material"
import { TodoType } from "../types/todoType"
import TodoItem from "./TodoItem"

interface TodoListProps {
  todos: TodoType[]
  onToggle: (id: string) => void
}

const TodoList: FC<TodoListProps> =({ todos, onToggle }) => {
  return (
    <List>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} />
      ))}
    </List>
  )
}

export default TodoList