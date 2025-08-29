import React from 'react';
import TodoForm from './components/TodoForm';
import { Container } from '@mui/material';

function App() {

  return (
    <Container maxWidth="sm" style={{ marginTop: 50 }}>
      <TodoForm onAdd={(text: string)=>{}}/>
    </Container>
  );
}

export default App;
