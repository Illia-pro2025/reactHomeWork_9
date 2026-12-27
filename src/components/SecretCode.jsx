import { Component } from "react";

export class SecretCode extends Component {
  state = {
    secretCode: null,
    user: "",
    indice: [],
    moves: 0,
    win: false,
    incorectCodes: [],
  };

  randomCode = () => {
    const randomNumber = Math.floor(Math.random() * 9000 + 1000);

    this.setState(() => ({
      secretCode: randomNumber,
    }));
  };

  addNumber = (event) => {
    const number = event.target.value;

    if (number.length > 4) {
      return;
    }

    this.setState(() => ({
      user: number,
    }));
  };

  play = () => {
    if (this.state.win || this.state.secretCode === null) {
      return;
    }

    if (this.state.user.length !== 4) {
      return;
    }

    if (this.state.secretCode === Number(this.state.user)) {
      this.setState((prev) => ({
        win: true,
        moves: prev.moves + 1,
        user: "",
      }));
      return;
    }

    if (this.state.moves === 0) {
      this.state.secretCode < 5000
        ? this.setState((prev) => ({
            indice: [...prev.indice, "betwen 1000 and 4999"],
          }))
        : this.setState((prev) => ({
            indice: [...prev.indice, "betwen 5000 and 9999"],
          }));
    }

    if (this.state.moves === 4) {
      this.state.secretCode % 2 === 0
        ? this.setState((prev) => ({
            indice: [...prev.indice, "Even"],
          }))
        : this.setState((prev) => ({
            indice: [...prev.indice, "Odd"],
          }));
    }

    if (this.state.moves >= 9) {
      let sum = this.state.secretCode - Number(this.state.user);

      this.setState((prev) => ({
        indice: [...prev.indice, `Secret number - your number = ${sum}`],
      }));
    }

    this.setState((prev) => ({
      incorectCodes: [...prev.incorectCodes, this.state.user],
      moves: prev.moves + 1,
      user: "",
    }));
  };
  reset = () => {
    this.setState(() => ({
      secretCode: null,
      user: "",
      indice: [],
      moves: 0,
      win: false,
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
              fontSize: "42px",
              letterSpacing: "8px",
              color: "#00e5ff",
              marginBottom: "30px",
            }}
          >
            {this.state.win
              ? `Secret number is ${this.state.secretCode}`
              : "❔❔❔❔"}
          </h1>

          <input
            onChange={this.addNumber}
            type="text"
            placeholder="Your code"
            value={this.state.user}
            maxLength={4}
            disabled={this.state.win}
            style={{
              width: "80%",
              padding: "15px",
              marginBottom: "20px",
              fontSize: "22px",
              textAlign: "center",
              letterSpacing: "6px",
              color: "white",
              background: "#1e293b",
              border: "2px solid #00e5ff",
              borderRadius: "12px",
              outline: "none",
              boxSizing: "border-box",
            }}
          />

          <div>
            <button
              onClick={this.randomCode}
              style={{
                padding: "14px 24px",
                margin: "8px",
                border: "none",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #8b5cf6, #6366f1)",
                color: "white",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Create code
            </button>
            <button
              onClick={this.reset}
              style={{
                padding: "14px 24px",
                margin: "8px",
                border: "none",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #8b5cf6, #6366f1)",
                color: "white",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              reset
            </button>

            <button
              onClick={this.play}
              style={{
                padding: "14px 24px",
                margin: "8px",
                border: "none",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #06b6d4, #0891b2)",
                color: "white",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Play
            </button>
          </div>

          <h3
            style={{
              fontSize: "20px",
              color: "#facc15",
              marginTop: "25px",
            }}
          >
            Moves: {this.state.moves}
          </h3>

          {this.state.win && (
            <h2
              style={{
                color: "#4ade80",
                fontSize: "30px",
                fontWeight: "bold",
              }}
            >
              You win! 🎉
            </h2>
          )}

          <ul
            style={{
              listStyle: "none",
              padding: "0",
              marginTop: "25px",
            }}
          >
            {this.state.indice.map((item, index) => {
              return (
                <li
                  key={index}
                  style={{
                    padding: "14px",
                    marginBottom: "10px",
                    background: "rgba(255,255,255,0.1)",
                    borderLeft: "4px solid #00e5ff",
                    borderRadius: "8px",
                    fontSize: "17px",
                    textAlign: "left",
                  }}
                >
                  {item}
                </li>
              );
            })}
          </ul>
          <ul
            style={{
              listStyle: "none",
              padding: "0",
              marginTop: "25px",
              
            }}
          >
            {this.state.incorectCodes.map((item, index) => {
              return (
                <li
                  key={index}
                  style={{
                    padding: "14px",
                    marginBottom: "10px",
                    background: "rgba(255,255,255,0.1)",
                    borderLeft: "4px solid #00e5ff",
                    borderRadius: "8px",
                    fontSize: "17px",
                    textAlign: "left",
                  }}
                >
                  <s> {item}</s>
                </li>
              );
            })}
          </ul>
        </div>
      </>
    );
  }
}
