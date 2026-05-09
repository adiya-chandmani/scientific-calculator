"use client";

import { useMemo, useState } from "react";

type MemoryKey = "ans";

type EvalResult = { value: number; display: string };

const buttonRows = [
  ["AC", "DEL", "(", ")", "%"],
  ["sin(", "cos(", "tan(", "π", "/"],
  ["ln(", "log(", "√(", "^", "*"],
  ["7", "8", "9", "e", "-"],
  ["4", "5", "6", "1/x", "+"],
  ["1", "2", "3", "0", "."],
];

const quickExamples = [
  "sin(π/2)",
  "log(1000)",
  "√(144)+3^2",
  "(25%*80)+12",
];

function normalizeExpression(input: string, ans: number) {
  return input
    .replace(/\s+/g, "")
    .replace(/π/g, "pi")
    .replace(/√\(/g, "sqrt(")
    .replace(/(\d+(?:\.\d+)?)%/g, "($1/100)")
    .replace(/\^/g, "**")
    .replace(/\bANS\b/g, String(ans));
}

function tokenize(expression: string) {
  const tokens: string[] = [];
  let i = 0;

  while (i < expression.length) {
    const char = expression[i];

    if (/[0-9.]/.test(char)) {
      let value = char;
      i += 1;
      while (i < expression.length && /[0-9.]/.test(expression[i])) {
        value += expression[i];
        i += 1;
      }
      tokens.push(value);
      continue;
    }

    if (/[a-z]/i.test(char)) {
      let value = char;
      i += 1;
      while (i < expression.length && /[a-z]/i.test(expression[i])) {
        value += expression[i];
        i += 1;
      }
      tokens.push(value);
      continue;
    }

    if (char === "*" && expression[i + 1] === "*") {
      tokens.push("**");
      i += 2;
      continue;
    }

    if ("+-*/(),".includes(char)) {
      tokens.push(char);
      i += 1;
      continue;
    }

    throw new Error(`Unsupported character: ${char}`);
  }

  return tokens;
}

function parseExpression(input: string) {
  const tokens = tokenize(input);
  let index = 0;

  const constants: Record<string, number> = { pi: Math.PI, e: Math.E };
  const functions: Record<string, (value: number) => number> = {
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    ln: Math.log,
    log: (value) => Math.log10(value),
    sqrt: Math.sqrt,
  };

  function peek() {
    return tokens[index];
  }

  function consume(expected?: string) {
    const token = tokens[index];
    if (!token) throw new Error("Unexpected end of expression");
    if (expected && token !== expected) throw new Error(`Expected ${expected}`);
    index += 1;
    return token;
  }

  function parsePrimary(): number {
    const token = peek();
    if (!token) throw new Error("Incomplete expression");

    if (token === "+") {
      consume("+");
      return parsePrimary();
    }

    if (token === "-") {
      consume("-");
      return -parsePrimary();
    }

    if (token === "(") {
      consume("(");
      const value = parseAddSubtract();
      consume(")");
      return value;
    }

    if (/^\d/.test(token)) {
      consume();
      return Number(token);
    }

    if (token in constants) {
      consume();
      return constants[token];
    }

    if (token in functions) {
      consume();
      consume("(");
      const value = parseAddSubtract();
      consume(")");
      return functions[token](value);
    }

    throw new Error(`Unexpected token: ${token}`);
  }

  function parsePower(): number {
    let value = parsePrimary();
    while (peek() === "**") {
      consume("**");
      value = value ** parsePrimary();
    }
    return value;
  }

  function parseMultiplyDivide(): number {
    let value = parsePower();
    while (["*", "/"].includes(peek())) {
      const operator = consume();
      const nextValue = parsePower();
      value = operator === "*" ? value * nextValue : value / nextValue;
    }
    return value;
  }

  function parseAddSubtract(): number {
    let value = parseMultiplyDivide();
    while (["+", "-"].includes(peek())) {
      const operator = consume();
      const nextValue = parseMultiplyDivide();
      value = operator === "+" ? value + nextValue : value - nextValue;
    }
    return value;
  }

  const result = parseAddSubtract();
  if (index !== tokens.length) throw new Error("Unexpected trailing input");
  return result;
}

function evaluateExpression(input: string, ans: number): EvalResult {
  const normalized = normalizeExpression(input, ans);
  const prepared = normalized.replace(/\*\*/g, " ** ");
  const value = parseExpression(prepared);

  if (!Number.isFinite(value)) {
    throw new Error("Result is not a finite number");
  }

  return {
    value,
    display: Number(value.toFixed(12)).toString(),
  };
}

export function ScientificCalculatorTool() {
  const [expression, setExpression] = useState("sin(π/2)");
  const [ans, setAns] = useState(0);
  const [result, setResult] = useState("1");
  const [error, setError] = useState<string | null>(null);

  const memory = useMemo<Record<MemoryKey, string>>(() => ({ ans: Number(ans.toFixed(12)).toString() }), [ans]);

  function insertToken(token: string) {
    if (token === "AC") {
      setExpression("");
      setResult("0");
      setError(null);
      return;
    }

    if (token === "DEL") {
      setExpression((value) => value.slice(0, -1));
      setError(null);
      return;
    }

    if (token === "1/x") {
      setExpression((value) => (value ? `1/(${value})` : "1/("));
      setError(null);
      return;
    }

    setExpression((value) => `${value}${token}`);
    setError(null);
  }

  function handleCalculate() {
    try {
      const next = evaluateExpression(expression, ans);
      setAns(next.value);
      setResult(next.display);
      setError(null);
    } catch (calcError) {
      setError(calcError instanceof Error ? calcError.message : "Invalid expression");
    }
  }

  return (
    <section className="tool-layout" aria-labelledby="tool-heading">
      <div className="panel">
        <div className="tool-topline">
          <div>
            <h2 id="tool-heading" className="section-title">Online scientific calculator</h2>
            <p className="tool-description">Supports trig, logs, powers, roots, constants, percentages, and nested expressions.</p>
          </div>
          <div className="memory-chip" aria-label="Stored answer">ANS: {memory.ans}</div>
        </div>

        <label className="field" htmlFor="expression">
          <span>Expression</span>
          <input
            id="expression"
            className="input expression-input"
            inputMode="text"
            value={expression}
            onChange={(event) => setExpression(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                handleCalculate();
              }
            }}
            aria-describedby="expression-help"
          />
        </label>
        <p id="expression-help" className="note">Examples: sin(π/2), log(100), √(81), 3^4, (25%*480)+12</p>

        <div className="result-hero" aria-live="polite">
          <p className="note">Result</p>
          <h3>{error ? "Calculation error" : result}</h3>
          <p>{error || "Press Calculate or hit Enter to evaluate the current expression."}</p>
        </div>

        <div className="tool-grid">
          <div className="calculator-pad" role="group" aria-label="Calculator keypad">
            {buttonRows.flat().map((token) => (
              <button key={token} type="button" className={`calc-key ${token === "=" ? "accent-key" : ""}`} onClick={() => insertToken(token)}>
                {token}
              </button>
            ))}
            <button type="button" className="calc-key accent-key wide-key" onClick={handleCalculate}>
              Calculate
            </button>
          </div>

          <aside className="side-panel">
            <div className="mini-panel">
              <h3>Quick examples</h3>
              <div className="example-list">
                {quickExamples.map((example) => (
                  <button key={example} type="button" className="example-chip" onClick={() => setExpression(example)}>
                    {example}
                  </button>
                ))}
              </div>
            </div>
            <div className="mini-panel">
              <h3>Notes</h3>
              <ul>
                <li>Trig functions use radians.</li>
                <li><strong>ANS</strong> stores the last calculated result.</li>
                <li>Use parentheses for longer formulas.</li>
              </ul>
            </div>
          </aside>
        </div>

        <div className="stat-grid">
          {[
            ["Functions", "sin, cos, tan, ln, log, √"],
            ["Constants", "π and e"],
            ["Operators", "+, -, ×, ÷, ^, %"],
          ].map(([label, value]) => (
            <article className="stat-card" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
