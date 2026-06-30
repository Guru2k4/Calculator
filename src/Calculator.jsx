import React, { useState } from "react";

// Signature: amber LED-style display on a brushed slate body, like a
// vintage desktop calculator instrument rather than a generic phone app.

const OP_SYMBOLS = { "/": "÷", "*": "×", "-": "−", "+": "+" };

export default function Calculator() {
  const [expression, setExpression] = useState("");
  const [justEvaluated, setJustEvaluated] = useState(false);

  const press = (val) => {
    if (justEvaluated && !["+", "-", "*", "/"].includes(val)) {
      setExpression(val === "." ? "0." : val);
      setJustEvaluated(false);
      return;
    }
    setJustEvaluated(false);
    setExpression((prev) => prev + val);
  };

  const clear = () => {
    setExpression("");
    setJustEvaluated(false);
  };

  const backspace = () => {
    setExpression((prev) => prev.slice(0, -1));
    setJustEvaluated(false);
  };

  const evaluate = () => {
    if (!expression) return;
    try {
      // eslint-disable-next-line no-eval
      const result = eval(expression.replace(/%/g, "/100"));
      setExpression(String(Number.isFinite(result) ? result : "Error"));
      setJustEvaluated(true);
    } catch {
      setExpression("Error");
      setJustEvaluated(true);
    }
  };

  const display = expression
    .split("")
    .map((c) => OP_SYMBOLS[c] || c)
    .join("") || "0";

  const Btn = ({ label, onClick, variant = "num", span = false }) => {
    const base =
      "select-none rounded-xl text-2xl font-medium tracking-wide transition-all duration-100 active:scale-95 active:translate-y-px shadow-[0_3px_0_rgba(0,0,0,0.35)] active:shadow-[0_1px_0_rgba(0,0,0,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400";
    const variants = {
      num: "bg-stone-300 text-stone-900 hover:bg-stone-200",
      op: "bg-[#3a4048] text-amber-400 hover:bg-[#454c55]",
      func: "bg-[#1f242b] text-stone-400 hover:bg-[#272d34]",
      equal: "bg-amber-500 text-[#1a1d22] hover:bg-amber-400",
    };
    return (
      <button
        onClick={onClick}
        className={`${base} ${variants[variant]} h-[72px] ${span ? "col-span-2" : ""}`}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#15171b] p-6">
      <div className="w-[400px] rounded-[32px] bg-gradient-to-b from-[#23272e] to-[#1a1d22] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.04)] border border-black/40">
        {/* Brand strip */}
        <div className="flex items-center justify-between px-1 mb-3">
          <span className="text-[11px] uppercase tracking-[0.25em] text-stone-500 font-semibold">
            Model 84
          </span>
          <span className="w-2 h-2 rounded-full bg-amber-500/80 shadow-[0_0_6px_2px_rgba(245,158,11,0.5)]" />
        </div>

        {/* LED Display */}
        <div className="mb-4 rounded-2xl bg-[#0e1012] border border-black/60 px-4 py-6 shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)]">
          <div
            className="text-right font-mono text-amber-400 text-5xl leading-none truncate"
            style={{ textShadow: "0 0 8px rgba(245,158,11,0.55)" }}
          >
            {display}
          </div>
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-4 gap-2.5">
          <Btn label="C" onClick={clear} variant="func" />
          <Btn label="⌫" onClick={backspace} variant="func" />
          <Btn label="%" onClick={() => press("%")} variant="func" />
          <Btn label="÷" onClick={() => press("/")} variant="op" />

          <Btn label="7" onClick={() => press("7")} />
          <Btn label="8" onClick={() => press("8")} />
          <Btn label="9" onClick={() => press("9")} />
          <Btn label="×" onClick={() => press("*")} variant="op" />

          <Btn label="4" onClick={() => press("4")} />
          <Btn label="5" onClick={() => press("5")} />
          <Btn label="6" onClick={() => press("6")} />
          <Btn label="−" onClick={() => press("-")} variant="op" />

          <Btn label="1" onClick={() => press("1")} />
          <Btn label="2" onClick={() => press("2")} />
          <Btn label="3" onClick={() => press("3")} />
          <Btn label="+" onClick={() => press("+")} variant="op" />

          <Btn label="0" onClick={() => press("0")} span />
          <Btn label="." onClick={() => press(".")} />
          <Btn label="=" onClick={evaluate} variant="equal" />
        </div>
      </div>
    </div>
  );
}
