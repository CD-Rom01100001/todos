import React from 'react';
import TodoForm from './components/TodoForm';
import { useTodos } from './hooks/useTodos';
import { Container, Typography } from '@mui/material';

function App() {
  /* деструктуризация всех задач/функций для их использования */
  const {todos, addTodo, toggleTodo, clearCompleted} = useTodos()

  /* количество оставшихся/не выполниных задач */
  const remainingTodos = todos.filter(todo => !todo.completed).length

  return (
    <Container maxWidth="sm" style={{ marginTop: 50 }}>
      <TodoForm onAdd={(text: string)=>{}}/>

      <Typography>
        Количество оставшихся задач: {remainingTodos}
      </Typography>
    </Container>
  );
}

export default App;
