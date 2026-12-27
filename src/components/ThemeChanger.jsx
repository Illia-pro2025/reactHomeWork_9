import { Component } from "react";

export class ThemeChanger extends Component {
  state = { dark: false, color: "#b5271d" };
  handleColor = () => {
    const colorCode = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
    this.setState({color: colorCode});
  };
  render() {
    return (
      <div
        style={{
          maxWidth: "500px",
          margin: "60px auto",
          padding: "35px",
          textAlign: "center",
          background: this.state.dark
            ? "linear-gradient(135deg, #141e30, #243b55)"
            : "linear-gradient(135deg, #e0f2fe, #f8fafc)",
          borderRadius: "20px",
          boxShadow: "0 10px 35px rgba(0,0,0,0.3)",
          color: this.state.dark ? "white" : "#141e30",
          fontFamily: "Arial, sans-serif",
          transition: "all 0.3s ease",
        }}
      >
        <h1
          style={{
            fontSize: "42px",
            color: this.state.dark ? "#00e5ff" : "#2563eb",
            marginBottom: "30px",
            letterSpacing: "3px",
          }}
        >
          🌍 Hello World!
        </h1>

        <h2
          style={{
            fontSize: "22px",
            marginBottom: "25px",
            color: this.state.dark ? "#facc15" : "#475569",
          }}
        >
          {this.state.dark ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </h2>

        <button
          onClick={() => {
            this.setState((prev) => ({
              dark: !prev.dark,
            }));
          }}
          style={{
            padding: "14px 24px",
            margin: "10px",
            border: "none",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #8b5cf6, #6366f1)",
            color: "white",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            transition: "0.3s",
          }}
        >
          {this.state.dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        <button
          onClick={this.handleColor}
          style={{
            padding: "14px 24px",
            margin: "10px",
            border: "none",
            borderRadius: "10px",
            background: this.state.color,
            color: "white",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            transition: "0.3s",
          }}
        >
          🎨 Random Color
        </button>
      </div>
    );
  }
}
