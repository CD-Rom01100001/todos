import React, { useState } from 'react';
import TodoForm from './components/TodoForm';
import { useTodos } from './hooks/useTodos';
import { Container, Typography, Button } from '@mui/material';
import TodoList from './components/TodoList';

function App() {
  /* деструктуризация всех задач/функций для их использования */
  const {todos, addTodo, toggleTodo, clearCompleted} = useTodos()

  /* количество оставшихся/не выполниных задач */
  const remainingTodos = todos.filter(todo => !todo.completed).length

  /* какие задачи показывать */
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  /* создаём отфильтрованный список на основе переменой filter */
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed// берем только невыполненные
    if (filter === 'completed') return todo.completed// берем только выполненные
    return true// берем все
  })

  return (
    <Container maxWidth="sm" style={{ marginTop: 50 }}>
      <TodoForm onAdd={addTodo}/>

      <TodoList todos={filteredTodos} onToggle={toggleTodo} />

      <Typography>
        Количество оставшихся задач: {remainingTodos}
      </Typography>

      <Button onClick={clearCompleted} color="error" variant="outlined" style={{ marginTop: 8 }}>
        Очистить выполненные
      </Button>
    </Container>
  );
}

export default App;
