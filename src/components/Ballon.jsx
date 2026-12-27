import { Component } from "react";

export class Ballon extends Component {
  state = {
    x: 0,
    y: 0,
    score: 0,
    isGamesOver: false,
  };
  catchBallon = () => {
    if (this.state.isGamesOver) {
      return;
    }
    const randomX = Math.floor(Math.random() * 450);
    const randomY = Math.floor(Math.random() * 450);
    this.setState((prev) => {
      const newScore = prev.score + 1;
      return {
        x: randomX,
        y: randomY,
        score: newScore,
        isGamesOver: newScore >= 15,
      };
    });
  };
  render() {
    return (
      <>
        <div
          style={{
            maxWidth: "600px",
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
              marginBottom: "25px",
            }}
          >
            🎈 Balloon Game
          </h1>

          <h1
            style={{
              fontSize: "28px",
              color: "#facc15",
              marginBottom: "25px",
            }}
          >
            Score : {this.state.score}
          </h1>

          {this.state.isGamesOver && (
            <h2
              style={{
                color: "#4ade80",
                fontSize: "30px",
                fontWeight: "bold",
                marginBottom: "25px",
              }}
            >
              You won! 🎉
            </h2>
          )}

          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "500px",
              height: "500px",
              margin: "auto",
              background: "linear-gradient(135deg, #1e293b, #334155)",
              border: "2px solid #00e5ff",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 5px 20px rgba(0,229,255,0.2)",
              boxSizing: "border-box",
            }}
          >
            {!this.state.isGamesOver && (
              <div
                onClick={this.catchBallon}
                style={{
                  position: "absolute",
                  left: this.state.x,
                  top: this.state.y,
                  cursor: "pointer",
                  fontSize: "75px",
                  transition: "all 0.3s ease",
                  userSelect: "none",
                }}
              >
                🎈
              </div>
            )}
          </div>
        </div>
      </>
    );
  }
}
