import { Component } from "react";

class Counter extends Component {
  // КРОК 1: задати defaultProps зі значенням step: 1

  // КРОК 2: задати початковий state з count: 0

  // КРОК 3: прив'язати handleReset через конструктор (constructor bind)
  constructor(props) {
    super(props);
    // this.handleReset = ...
  }

  // КРОК 4: оголосити handleReset як звичайний метод класу
  // (прив'язаний через конструктор — крок 3)
  handleReset() {}

  // КРОК 5: оголосити handleIncrement як публічне поле-стрілку
  // (контекст прив'язується автоматично, без конструктора)
  handleIncrement = () => {};

  // КРОК 6: оголосити handleDecrement як публічне поле-стрілку
  handleDecrement = () => {};

  render() {
    // КРОК 7: отримати step з props та count зі state

    return (
      <div>
        {/* КРОК 8: відобразити поточне значення count */}

        {/* КРОК 9: кнопка Increment — onClick передати посилання на метод (не інлайн!) */}
        <button type="button">Increment by {/* step */}</button>

        {/* КРОК 10: кнопка Decrement */}
        <button type="button">Decrement by {/* step */}</button>

        {/* КРОК 11: кнопка Reset (використовує handleReset, прив'язаний через конструктор) */}
        <button type="button">Reset</button>
      </div>
    );
  }
}

export default Counter;
