import { useState } from "react"
import { v4 as uuidv4 } from "uuid"// генератор уникальных ID
import { TodoType } from "../types/todoType"

/* даный хук полностью управляет списком задач */
export const useTodos = () => {

  /* Хранит массив всех задач */
  const [todos, setTodos] = useState<TodoType[]>([])

  /* Добавляет новую задачу */
  const addTodo = (text: string) => {
    setTodos(prev => [...prev, {id: uuidv4(), text, completed: false}])
  }

  /* Переключает статус задачи и изменяет состояние задачи на выполненый не выполненый */
  /* принимает id задачи, перебирает массив задач и если id совпал, меняет значение completed на противопаложный */
  const toggleTodo = (id: string) => {
    setTodos(prev => 
      prev.map(todo => {
        if (todo.id === id) {
          return {...todo, completed: !todo.completed}
        }
        return todo
      })
    )
  }

  /* Очищает все выполненные задачи и оставляет в списке только те задачи, у которых completed === false */
  const clearCompleted = () => {
    setTodos(prev => prev.filter(todo => {
      return todo.completed === false && todo
    }))
  }

  /* возвращаем объект со всеми задачами/функциями для дальнейшего их использования */
  return { todos, addTodo, toggleTodo, clearCompleted }

}