import { Component } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// 1. defaultProps  – задають значення пропів за замовчуванням
// 2. State         – внутрішній стан компонента (лічильник)
// 3. constructor bind  – прив'язка контексту через конструктор (handleReset)
// 4. Class-field arrow – прив'язка контексту через публічне поле (handleIncrement / handleDecrement)
// ─────────────────────────────────────────────────────────────────────────────

class Counter extends Component {
  // 1️⃣  defaultProps: якщо step не передали ззовні — буде 1
  static defaultProps = {
    step: 1,
  };

  // 2️⃣  State: зберігаємо поточне значення лічильника
  state = {
    count: 0,
  };

  // 3️⃣  Constructor bind: контекст прив'язується один раз під час створення екземпляра
  constructor(props) {
    super(props);
    this.handleReset = this.handleReset.bind(this);
  }

  handleReset() {
    console.log("Reset! this.props:", this.props); // працює завдяки bind
    this.setState({ count: 0 });
  }

  // 4️⃣  Class-field arrow functions: this завжди вказує на екземпляр класу
  //     (записуються в об'єкт екземпляра, а не у prototype)
  handleIncrement = (evt) => {
    console.log("Increment clicked!", evt);
    console.log("this.props:", this.props); // працює
    this.setState((prev) => ({ count: prev.count + this.props.step }));
  };

  handleDecrement = (evt) => {
    console.log("Decrement clicked!", evt);
    console.log("this.props:", this.props); // працює
    this.setState((prev) => ({ count: prev.count - this.props.step }));
  };

  render() {
    const { step } = this.props;
    const { count } = this.state;

    return (
      <div style={styles.wrapper}>
        <h2 style={styles.title}>Class Component Counter</h2>

        <span style={styles.count}>{count}</span>

        {/* Передаємо посилання на метод, НЕ інлайн-колбек (антипатерн уникнуто) */}
        <div style={styles.buttons}>
          <button type="button" onClick={this.handleIncrement} style={styles.btn}>
            Increment by {step}
          </button>

          <button type="button" onClick={this.handleDecrement} style={styles.btn}>
            Decrement by {step}
          </button>

          {/* handleReset прив'язаний через конструктор */}
          <button type="button" onClick={this.handleReset} style={{ ...styles.btn, ...styles.reset }}>
            Reset (constructor bind)
          </button>
        </div>

        <p style={styles.hint}>
          step prop = <strong>{step}</strong> &nbsp;|&nbsp; defaultProps задані як{" "}
          <code>static defaultProps = {"{ step: 1 }"}</code>
        </p>
      </div>
    );
  }
}

const styles = {
  wrapper: {
    fontFamily: "sans-serif",
    maxWidth: 420,
    margin: "60px auto",
    padding: "32px 40px",
    borderRadius: 12,
    boxShadow: "0 4px 24px rgba(0,0,0,.12)",
    textAlign: "center",
  },
  title: { marginBottom: 24, color: "#333" },
  count: { display: "block", fontSize: 72, fontWeight: 700, color: "#6366f1", margin: "16px 0" },
  buttons: { display: "flex", flexDirection: "column", gap: 10, marginTop: 20 },
  btn: {
    padding: "10px 20px",
    fontSize: 15,
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    background: "#6366f1",
    color: "#fff",
  },
  reset: { background: "#64748b" },
  hint: { marginTop: 24, fontSize: 13, color: "#888" },
};

export default Counter;
