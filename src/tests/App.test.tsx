import { render, screen, fireEvent } from "@testing-library/react"
import '@testing-library/jest-dom'
import App from "../App"

/* Данный тест гарантирует, что после ввода новой задачи в поле и нажатия на кнопку, эта задача появляется в списке на экране. 
Если что-то в этой цепочке перестанет работать (поле не принимает текст, кнопка не реагирует, список не обновляется) то тест упадёт и подскажет, 
что есть проблема. */
test("добавление новой задачи", () => {
  render(<App />);
  const input = screen.getByLabelText(/New todo/i)// ищет поле ввода по его placeholder пока пользователь ничего не ввёл без учёта регистра
  const button = screen.getByText(/Add/i)// ищет кнопку по её тексту

  fireEvent.change(input, { target: { value: "Купить хлеб" } })// имитирует ввод текста "Купить хлеб" в поле
  fireEvent.click(button)// имитирует нажатие на кнопку "Add"

  /* Проверка результата
  - getByText("Купить хлеб") ищет элемент, в котором есть этот текст
  - toBeInTheDocument() подтверждает, что такой элемент есть в DOM после добавления
  */
  expect(screen.getByText("Купить хлеб")).toBeInTheDocument()
})