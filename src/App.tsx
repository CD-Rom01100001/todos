import { useState } from 'react';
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
    <Container maxWidth="sm" style={{ marginTop: 50, padding: 0, border: '1px solid #999' }}>
      <TodoForm onAdd={addTodo}/>

      <TodoList todos={filteredTodos} onToggle={toggleTodo} />



      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0 10px', marginTop: 16, padding: '0 20px' }}>

        <Typography style={{ display: 'flex', alignItems: 'center' }}>
          {remainingTodos} items left
        </Typography>

        <Button 
          variant={filter === "all" ? "contained" : "text"}
          onClick={() => setFilter("all")}
        >
          All
        </Button>

        <Button 
          variant={filter === "active" ? "contained" : "text"} 
          onClick={() => setFilter("active")}
        >
          Active
        </Button>

        <Button  
          variant={filter === "completed" ? "contained" : "text"} 
          onClick={() => setFilter("completed")}
        >
          Completed
        </Button>

        <Button onClick={clearCompleted} color="error" variant="outlined">
          Clear completed
        </Button>

      </div>

     
    </Container>
  );
}

export default App;
