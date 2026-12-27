import { Component } from "react";
const ITEMS = ["💰", "💰", "💰", "💎", "💣"];
export class Bomba extends Component {
  state = {
    items: [],
    score: 0,
    gameOver: false,
    message: "appuis start!",
  };
  onStart = () => {
    this.setState({
      items: Array(9).fill("❓"),
      score: 0,
      gameOver: false,
      message: "trouve les tresor ",
    });
  };
  onCells = (index) => {
    if (this.state.gameOver) {
      return;
    }
    if (this.state.items[index] !== "❓") {
      return;
    }
    const randomItem = ITEMS[Math.floor(Math.random() * ITEMS.length)];
    const newItems = [...this.state.items];
    newItems[index] = randomItem;
    if (randomItem === "💣") {
      this.setState({
        message: "you game over",
        gameOver: true,
        items: newItems,
      });
      return;
    }
    this.setState((prev) => ({
      items: newItems,

      score: prev.score + (randomItem === "💎" ? 5 : 1),
      gameOver: false,
      message: randomItem === "💎" ? "t'a gagné 5" : "t'a gagne une piece",
    }));
  };
  render() {
    return (
      <>
        <div
          style={{
            maxWidth: "500px",
            margin: "60px auto",
            padding: "35px",
            textAlign: "center",
            background: "linear-gradient(135deg, #141e30, #243b55)",
            borderRadius: "20px",
            boxShadow: "0 10px 35px rgba(0,0,0,0.3)",
            color: "white",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <h1
            style={{
              fontSize: "36px",
              color: "#00e5ff",
              marginBottom: "20px",
            }}
          >
            💣 Bomb Game
          </h1>

          <h2
            style={{
              color: "#4ade80",
              fontSize: "24px",
              marginBottom: "20px",
            }}
          >
            {this.state.message}
          </h2>

          <h2
            style={{
              fontSize: "26px",
              color: "#facc15",
              marginBottom: "25px",
            }}
          >
            Score : {this.state.score}
          </h2>

          <button
            onClick={this.onStart}
            style={{
              padding: "14px 24px",
              marginBottom: "25px",
              border: "none",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #8b5cf6, #6366f1)",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Start Game 💣
          </button>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "12px",
              padding: "15px",
              maxWidth: "350px",
              margin: "auto",
              background: "linear-gradient(135deg, #1e293b, #334155)",
              border: "2px solid #00e5ff",
              borderRadius: "15px",
              boxShadow: "0 5px 20px rgba(0,229,255,0.2)",
              boxSizing: "border-box",
            }}
          >
            {this.state.items.map((item, index) => {
              return (
                <button
                  key={index}
                  disabled={item !== "❓" || this.state.gameOver}
                  onClick={() => this.onCells(index)}
                  style={{
                    width: "100%",
                    aspectRatio: "1",
                    background:
                      item === "💣"
                        ? "linear-gradient(135deg, #ef4444, #b91c1c)"
                        : item === "❓"
                          ? "linear-gradient(135deg, #475569, #334155)"
                          : "linear-gradient(135deg, #22c55e, #16a34a)",
                    border: "2px solid #00e5ff",
                    borderRadius: "12px",
                    fontSize: "35px",
                    color: "white",
                    cursor:
                      item !== "❓" || this.state.gameOver
                        ? "not-allowed"
                        : "pointer",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                    transition: "0.3s",
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      </>
    );
  }
}
