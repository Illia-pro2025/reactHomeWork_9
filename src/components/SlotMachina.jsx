import { Component } from "react";

const EMOJIS = ["🍒", "🍋", "🍇", "🍉", "⭐️", "💎"];

export class SlotMachina extends Component {
  state = {
    slots: ["?", "?", "?"],
    message: "",
    balance: 10000,
    games: 0,
  };

  play = () => {
    if (this.state.balance < 10) {
      return;
    }

    const newSlots = Array.from({ length: 3 }, () => {
      const randomIndex = Math.floor(Math.random() * EMOJIS.length);
      return EMOJIS[randomIndex];
    });

    const win = Math.random() < 0.00001;

    if (win) {
      newSlots[1] = newSlots[0];
      newSlots[2] = newSlots[0];
    } else {
      if (newSlots[0] === newSlots[1] && newSlots[1] === newSlots[2]) {
        const autres = EMOJIS.filter((e) => e !== newSlots[0]);

        newSlots[2] = autres[Math.floor(Math.random() * autres.length)];
      }
    }

    let price = 0;

    const isWinner = newSlots[0] === newSlots[1] && newSlots[1] === newSlots[2];

    if (isWinner) {
      if (newSlots[0] === "🍒") {
        price = 100;
      } else if (newSlots[0] === "💎") {
        price = 200;
      } else {
        price = 50;
      }
    }

    this.setState((prev) => ({
      slots: newSlots,
      message: isWinner ? " YOU WINNER " : " YOU LOSER",
      balance: prev.balance - 10 + price,
      games: prev.games + 1,
    }));
  };

  render() {
    return (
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
            fontSize: "42px",
            color: "#00e5ff",
            marginBottom: "25px",
            letterSpacing: "5px",
          }}
        >
          🎰 LOTO
        </h1>

        <h2
          style={{
            fontSize: "28px",
            color: "#facc15",
            marginBottom: "25px",
          }}
        >
          💰 Balance : {this.state.balance}$
        </h2>

        <div
          style={{
            padding: "25px",
            marginBottom: "25px",
            background: "linear-gradient(135deg, #1e293b, #334155)",
            border: "2px solid #00e5ff",
            borderRadius: "15px",
            fontSize: "45px",
            letterSpacing: "10px",
            boxShadow: "0 5px 20px rgba(0,229,255,0.2)",
          }}
        >
          {this.state.slots.join(" ")}
        </div>

        <h2
          style={{
            color: "#4ade80",
            fontSize: "24px",
            marginBottom: "20px",
          }}
        >
          {this.state.message}
        </h2>

        <h3
          style={{
            color: "#facc15",
            fontSize: "20px",
            marginBottom: "25px",
          }}
        >
          Games n° {this.state.games}
        </h3>

        <button
          onClick={this.play}
          disabled={this.state.balance < 10}
          style={{
            padding: "15px 40px",
            border: "none",
            borderRadius: "10px",
            background:
              this.state.balance < 10
                ? "#64748b"
                : "linear-gradient(135deg, #8b5cf6, #6366f1)",
            color: "white",
            fontSize: "20px",
            fontWeight: "bold",
            cursor: this.state.balance < 10 ? "not-allowed" : "pointer",
            boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
            transition: "0.3s",
          }}
        >
          🎰 PLAY
        </button>
      </div>
    );
  }
}
