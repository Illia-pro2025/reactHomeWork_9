import { Component } from "react";
const cells = Array.from({ length: 9 });
export class CrazyFrog extends Component {
  state = {
    frogIndex: 4,
    score: 0,
    message: "",
    isVisibily: false,
  };
  handleClick = (index) => {
    const isWinner = index === this.state.frogIndex;

    const newFrogIndex = Math.floor(Math.random() * 9);
    this.setState((prev) => ({
      frogIndex: newFrogIndex,
      score: isWinner ? prev.score + 1 : prev.score,
      message: isWinner ? "you win froge" : "you loser froge",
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
            🐸 Crazy Frog
          </h1>

          <h2
            style={{
              color: "#4ade80",
              fontSize: "24px",
              marginBottom: "15px",
            }}
          >
            {this.state.message}
          </h2>

          <h2
            style={{
              fontSize: "26px",
              color: "#facc15",
              marginBottom: "30px",
            }}
          >
            Score : {this.state.score}
          </h2>

          <div
            style={{
              width: "100%",
              maxWidth: "350px",
              margin: "auto",
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "12px",
              padding: "15px",
              background: "linear-gradient(135deg, #1e293b, #334155)",
              border: "2px solid #00e5ff",
              borderRadius: "15px",
              boxShadow: "0 5px 20px rgba(0,229,255,0.2)",
              boxSizing: "border-box",
            }}
          >
            {cells.map((_, index) => (
              <button
                key={index}
                onClick={() => this.handleClick(index)}
                style={{
                  width: "100%",
                  aspectRatio: "1",
                  background:
                    this.state.isVisibily && index === this.state.frogIndex
                      ? "linear-gradient(135deg, #22c55e, #16a34a)"
                      : "linear-gradient(135deg, #475569, #334155)",
                  border: "2px solid #00e5ff",
                  borderRadius: "12px",
                  fontSize: "35px",
                  cursor: "pointer",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                  transition: "0.3s",
                }}
              >
                {this.state.isVisibily && index === this.state.frogIndex
                  ? "🐸"
                  : "🤔"}
              </button>
            ))}
          </div>
        </div>
      </>
    );
  }
}
