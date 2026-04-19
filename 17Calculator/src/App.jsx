import React, { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");

  // =========================
  // Safe Parser (Shunting Yard)
  // =========================

  const operators = {
    "+": { precedence: 1, assoc: "L", fn: (a, b) => a + b },
    "-": { precedence: 1, assoc: "L", fn: (a, b) => a - b },
    "*": { precedence: 2, assoc: "L", fn: (a, b) => a * b },
    "/": { precedence: 2, assoc: "L", fn: (a, b) => a / b },
    "^": { precedence: 3, assoc: "R", fn: (a, b) => Math.pow(a, b) },
  };

  const functions = {
    sin: (x) => Math.sin(x),
    cos: (x) => Math.cos(x),
    tan: (x) => Math.tan(x),
    log: (x) => Math.log10(x),
    ln: (x) => Math.log(x),
    sqrt: (x) => Math.sqrt(x),
  };

  const tokenize = (expr) => {
    return expr.match(/(\d+(\.\d+)?)|[+\-*/^()]|sin|cos|tan|log|ln|sqrt/g);
  };

  const toRPN = (tokens) => {
    const output = [];
    const stack = [];

    tokens.forEach((token) => {
      if (!isNaN(token)) {
        output.push(token);
      } else if (functions[token]) {
        stack.push(token);
      } else if (operators[token]) {
        while (
          stack.length &&
          operators[stack[stack.length - 1]] &&
          ((operators[token].assoc === "L" &&
            operators[token].precedence <=
              operators[stack[stack.length - 1]].precedence) ||
            (operators[token].assoc === "R" &&
              operators[token].precedence <
                operators[stack[stack.length - 1]].precedence))
        ) {
          output.push(stack.pop());
        }
        stack.push(token);
      } else if (token === "(") {
        stack.push(token);
      } else if (token === ")") {
        while (stack.length && stack[stack.length - 1] !== "(") {
          output.push(stack.pop());
        }
        stack.pop();
        if (functions[stack[stack.length - 1]]) {
          output.push(stack.pop());
        }
      }
    });

    while (stack.length) {
      output.push(stack.pop());
    }

    return output;
  };

  const evalRPN = (rpn) => {
    const stack = [];

    rpn.forEach((token) => {
      if (!isNaN(token)) {
        stack.push(parseFloat(token));
      } else if (operators[token]) {
        const b = stack.pop();
        const a = stack.pop();
        stack.push(operators[token].fn(a, b));
      } else if (functions[token]) {
        const a = stack.pop();
        stack.push(functions[token](a));
      }
    });

    return stack[0];
  };

  const calculate = () => {
    try {
      const tokens = tokenize(input);
      const rpn = toRPN(tokens);
      const result = evalRPN(rpn);
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };

  // =========================
  // UI Handlers
  // =========================

  const handleClick = (val) => setInput((prev) => prev + val);
  const clear = () => setInput("");

  const buttons = [
    "7","8","9","/","sin(",
    "4","5","6","*","cos(",
    "1","2","3","-","tan(",
    "0",".","^","+","log(",
    "(",")","sqrt(","ln(","="
  ];

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">
      <div className="bg-gray-800 p-5 rounded-2xl shadow-xl w-96">

        {/* Display */}
        <div className="bg-black text-white text-right p-4 rounded-lg mb-4 text-xl overflow-x-auto">
          {input || "0"}
        </div>

        {/* Clear */}
        <button
          onClick={clear}
          className="w-full mb-3 bg-red-500 hover:bg-red-600 text-white p-3 rounded-lg"
        >
          C
        </button>

        {/* Buttons */}
        <div className="grid grid-cols-5 gap-2">
          {buttons.map((btn, i) => (
            <button
              key={i}
              onClick={() =>
                btn === "=" ? calculate() : handleClick(btn)
              }
              className={`p-3 rounded-lg text-sm font-semibold ${
                btn === "="
                  ? "bg-green-500 hover:bg-green-600 text-white"
                  : "bg-gray-700 hover:bg-gray-600 text-white"
              }`}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}