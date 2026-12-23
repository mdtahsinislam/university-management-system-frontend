"use client";

import { useState, useCallback } from "react";
import { X, Delete } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

function factorial(n: number): number {
  if (n < 0 || !Number.isFinite(n)) return NaN;
  if (n > 170) return Infinity;
  let r = 1;
  for (let i = 2; i <= Math.floor(n); i++) r *= i;
  return r;
}

export function ScientificCalculator({ open, onClose }: Props) {
  const [expr, setExpr] = useState("");
  const [display, setDisplay] = useState("0");
  const [isRad, setIsRad] = useState(true);
  const [error, setError] = useState("");

  const append = useCallback((token: string) => {
    setError("");
    setExpr((prev) => {
      const next = prev + token;
      setDisplay(next || "0");
      return next;
    });
  }, []);

  const clearAll = () => {
    setExpr("");
    setDisplay("0");
    setError("");
  };

  const backspace = () => {
    setError("");
    setExpr((prev) => {
      const next = prev.slice(0, -1);
      setDisplay(next || "0");
      return next;
    });
  };

  const toRad = (x: number) => (isRad ? x : (x * Math.PI) / 180);

  const evaluate = () => {
    if (!expr.trim()) return;
    try {
      let s = expr
        .replace(/π/g, `(${Math.PI})`)
        .replace(/e(?![a-zA-Z(])/g, `(${Math.E})`)
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-")
        .replace(/(\d+(?:\.\d+)?)%/g, "($1/100)")
        .replace(/√\(/g, "sqrt(")
        .replace(/(\d+(?:\.\d+)?)!/g, "fact($1)");

      // ^ power → **
      s = s.replace(/\^/g, "**");

      const fns: Record<string, (...a: number[]) => number> = {
        sin: (x) => Math.sin(toRad(x)),
        cos: (x) => Math.cos(toRad(x)),
        tan: (x) => Math.tan(toRad(x)),
        asin: (x) => (isRad ? Math.asin(x) : (Math.asin(x) * 180) / Math.PI),
        acos: (x) => (isRad ? Math.acos(x) : (Math.acos(x) * 180) / Math.PI),
        atan: (x) => (isRad ? Math.atan(x) : (Math.atan(x) * 180) / Math.PI),
        log: (x) => Math.log10(x),
        ln: (x) => Math.log(x),
        sqrt: (x) => Math.sqrt(x),
        abs: (x) => Math.abs(x),
        fact: factorial,
        pow: (a, b) => Math.pow(a, b),
      };

      // Allow only safe characters + function names
      if (!/^[0-9+\-*/().,%\sA-Za-z*^.]+$/.test(s.replace(/\*\*/g, ""))) {
        throw new Error("Invalid expression");
      }

      // eslint-disable-next-line no-new-func
      const fn = new Function(
        ...Object.keys(fns),
        `"use strict"; return (${s});`
      );
      const result = fn(...Object.values(fns));

      if (typeof result !== "number" || !Number.isFinite(result)) {
        throw new Error("Math error");
      }

      const out =
        Math.abs(result) < 1e-10
          ? "0"
          : Number(result.toPrecision(12)).toString();
      setDisplay(out);
      setExpr(out);
      setError("");
    } catch {
      setError("Error");
      setDisplay("Error");
    }
  };

  if (!open) return null;

  const btn =
    "h-11 rounded-xl text-sm font-semibold transition active:scale-95 border border-slate-200 dark:border-white/10";
  const num = `${btn} bg-white dark:bg-white/[0.06] hover:bg-slate-50 dark:hover:bg-white/10 text-slate-900 dark:text-white`;
  const op = `${btn} bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-500/20`;
  const fnBtn = `${btn} bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-white/10 text-xs`;
  const eq = `${btn} bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-600`;

  const keys: { label: string; action: () => void; className: string }[][] = [
    [
      { label: isRad ? "RAD" : "DEG", action: () => setIsRad((v) => !v), className: op },
      { label: "sin", action: () => append("sin("), className: fnBtn },
      { label: "cos", action: () => append("cos("), className: fnBtn },
      { label: "tan", action: () => append("tan("), className: fnBtn },
      { label: "⌫", action: backspace, className: op },
    ],
    [
      { label: "asin", action: () => append("asin("), className: fnBtn },
      { label: "acos", action: () => append("acos("), className: fnBtn },
      { label: "atan", action: () => append("atan("), className: fnBtn },
      { label: "log", action: () => append("log("), className: fnBtn },
      { label: "ln", action: () => append("ln("), className: fnBtn },
    ],
    [
      { label: "(", action: () => append("("), className: fnBtn },
      { label: ")", action: () => append(")"), className: fnBtn },
      { label: "√", action: () => append("√("), className: fnBtn },
      { label: "x²", action: () => append("^2"), className: fnBtn },
      { label: "xʸ", action: () => append("^"), className: fnBtn },
    ],
    [
      { label: "π", action: () => append("π"), className: fnBtn },
      { label: "e", action: () => append("e"), className: fnBtn },
      { label: "n!", action: () => append("!"), className: fnBtn },
      { label: "%", action: () => append("%"), className: fnBtn },
      { label: "÷", action: () => append("÷"), className: op },
    ],
    [
      { label: "7", action: () => append("7"), className: num },
      { label: "8", action: () => append("8"), className: num },
      { label: "9", action: () => append("9"), className: num },
      { label: "×", action: () => append("×"), className: op },
      { label: "C", action: clearAll, className: op },
    ],
    [
      { label: "4", action: () => append("4"), className: num },
      { label: "5", action: () => append("5"), className: num },
      { label: "6", action: () => append("6"), className: num },
      { label: "−", action: () => append("−"), className: op },
      { label: "±", action: () => {
          setExpr((p) => {
            if (!p) return p;
            const n = p.startsWith("−") || p.startsWith("-") ? p.replace(/^[-−]/, "") : `−${p}`;
            setDisplay(n || "0");
            return n;
          });
        }, className: fnBtn },
    ],
    [
      { label: "1", action: () => append("1"), className: num },
      { label: "2", action: () => append("2"), className: num },
      { label: "3", action: () => append("3"), className: num },
      { label: "+", action: () => append("+"), className: op },
      { label: "=", action: evaluate, className: eq },
    ],
    [
      { label: "0", action: () => append("0"), className: num },
      { label: "00", action: () => append("00"), className: num },
      { label: ".", action: () => append("."), className: num },
      { label: "abs", action: () => append("abs("), className: fnBtn },
      { label: "AC", action: clearAll, className: op },
    ],
  ];

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0c1220] shadow-2xl p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-bold text-lg">Scientific Calculator</h2>
            <p className="text-[11px] text-slate-500">
              Mode: {isRad ? "Radians" : "Degrees"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-xl border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mb-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-4 py-3 text-right min-h-[64px] flex flex-col justify-center">
          <p className="text-[11px] text-slate-400 truncate font-mono">
            {expr || " "}
          </p>
          <p
            className={`text-2xl font-bold font-mono tracking-tight ${
              error ? "text-red-500" : ""
            }`}
          >
            {display}
          </p>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {keys.flat().map((k, i) => (
            <button
              key={`${k.label}-${i}`}
              type="button"
              onClick={k.action}
              className={k.className}
            >
              {k.label === "⌫" ? <Delete size={16} className="mx-auto" /> : k.label}
            </button>
          ))}
        </div>

        <p className="mt-3 text-[10px] text-center text-slate-400">
          sin cos tan · log ln · √ x² xʸ · π e · n! · ( ) · RAD/DEG
        </p>
      </div>
    </div>
  );
}