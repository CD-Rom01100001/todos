import { FC, useState, useEffect } from 'react'
import { Button, TextField } from '@mui/material'

interface TodoFormProps {
  onAdd: (text: string) => void
}

const TodoForm: FC<TodoFormProps> = ({onAdd}) => {

  const [value, setValue] = useState<string>('')

  /* вызывается при отправке формы */
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()// отменяем стандартное поведение браузера
    if (!value.trim()) return// если в поле нет текста (или только пробелы), прерываем выполнение
    onAdd(value.trim())// вызываем переданную снаружи функцию и передаём ей очищенный от пробелов текст
    setValue('')// очищаем поле ввода
  }

  return (
    <form onSubmit={handleSubmit} style={{display: 'flex', justifyContent: 'space-between', gap: '10px', width: '100%'}}>
      
      <TextField 
        style={{width: '100%'}}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        id="outlined-basic" 
        label="New todo" 
        variant="outlined" 
        size="small"/>

      <Button 
        type='submit' 
        variant='contained'>
        Add
      </Button>
        
    </form>
  )
}

export default TodoForm