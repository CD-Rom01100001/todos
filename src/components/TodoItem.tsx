import { FC } from "react"
import { Checkbox, ListItem, ListItemText } from "@mui/material"
import { TodoType } from "../types/todoType"

interface TodoItemProps {
  todo: TodoType
  onToggle: (id: string) => void
}

const TodoItem: FC<TodoItemProps> = ({ todo, onToggle }) => {
  return (
    <ListItem>
      <Checkbox
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <ListItemText
        primary={todo.text}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          color: todo.completed ? "#999" : "inherit",
        }}
      />
    </ListItem>
  )
}

export default TodoItem