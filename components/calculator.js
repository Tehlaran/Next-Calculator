import { useState } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState("0");

  const handleClear = () => {
    setDisplay("0");
  };

  const handleButtonClick = (value) => {
    // If currently "0", replace it (unless it's an operator)
    if (display === "0" && value >= "0" && value <= "9") {
      setDisplay(value);
    } else {
      setDisplay((prev) => prev + value);
    }
  };

  const handleEquals = () => {
    try {
      // evaluate the expression
      // WARNING: eval should not be used in production, but acceptable for this lab
      // eslint-disable-next-line no-eval
      const result = eval(display);
      setDisplay(String(result));
    } catch (err) {
      setDisplay("Error");
    }
  };

  const handleEClick = () => {
    // Prevent starting with E or using multiple Es
    if (display === "0") return;
    if (display.includes("E")) return;

    setDisplay((prev) => prev + "E");
  };

  return (
    <div
      id="calculator-container"
      style={{
        maxWidth: "300px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        fontFamily: "sans-serif",
      }}
    >
      {/* Display */}
      <input
        id="display"
        type="text"
        readOnly
        value={display}
        style={{
          width: "100%",
          height: "40px",
          fontSize: "24px",
          textAlign: "right",
          marginBottom: "10px",
          paddingRight: "10px",
        }}
      />

      {/* Clear + E row */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <button
          id="btn-clear"
          onClick={handleClear}
          style={{ flex: 1, height: "40px" }}
        >
          C
        </button>

        <button
          id="btn-E"
          onClick={handleEClick}
          style={{ flex: 1, height: "40px" }}
        >
          E
        </button>
      </div>

      {/* Digits & operators */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "10px",
        }}
      >
        {/* Row 1 */}
        <button id="btn-7" onClick={() => handleButtonClick("7")}>7</button>
        <button id="btn-8" onClick={() => handleButtonClick("8")}>8</button>
        <button id="btn-9" onClick={() => handleButtonClick("9")}>9</button>
        <button id="btn-divide" onClick={() => handleButtonClick("/")}>/</button>

        {/* Row 2 */}
        <button id="btn-4" onClick={() => handleButtonClick("4")}>4</button>
        <button id="btn-5" onClick={() => handleButtonClick("5")}>5</button>
        <button id="btn-6" onClick={() => handleButtonClick("6")}>6</button>
        <button id="btn-multiply" onClick={() => handleButtonClick("*")}>*</button>

        {/* Row 3 */}
        <button id="btn-1" onClick={() => handleButtonClick("1")}>1</button>
        <button id="btn-2" onClick={() => handleButtonClick("2")}>2</button>
        <button id="btn-3" onClick={() => handleButtonClick("3")}>3</button>
        <button id="btn-subtract" onClick={() => handleButtonClick("-")}>-</button>

        {/* Row 4 */}
        <button id="btn-0" onClick={() => handleButtonClick("0")}>0</button>
        <button id="btn-equals" onClick={handleEquals}>=</button>
        <button id="btn-add" onClick={() => handleButtonClick("+")}>+</button>
      </div>
    </div>
  );
}
