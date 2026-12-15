import Counter from "./Counter";

function App() {
  // step={5} передається ззовні; якщо прибрати — спрацює defaultProps (step=1)
  return <Counter step={5} />;
}

export default App;
