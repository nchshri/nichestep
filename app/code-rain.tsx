"use client";

import { useEffect, useRef, useState } from "react";

type Lang = "java" | "python" | "csharp" | "javascript" | "html" | "css";
type Token = { text: string; kind: "kw" | "str" | "com" | "num" | "plain" };

const SNIPPETS: { lang: Lang; code: string }[] = [
  {
    lang: "javascript",
    code: `// main.js
const greet = (name) => \`hello, \${name}!\`;

async function loadProjects() {
  const res = await fetch("/api/projects");
  const data = await res.json();
  return data.filter((p) => p.featured);
}

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("mouseenter", () => link.classList.add("wiggle"));
});`,
  },
  {
    lang: "python",
    code: `# fish.py
from dataclasses import dataclass

@dataclass
class Fish:
    name: str
    speed: float = 1.5

    def swim(self, distance: int) -> str:
        return f"{self.name} swam {distance * self.speed}m"

school = [Fish("sardine"), Fish("mackerel", 2.0)]
for fish in school:
    print(fish.swim(10))`,
  },
  {
    lang: "java",
    code: `// Wave.java
public class Wave {
    private final double amplitude;

    public Wave(double amplitude) {
        this.amplitude = amplitude;
    }

    public double heightAt(double x) {
        return amplitude * Math.sin(x / 40.0);
    }

    public static void main(String[] args) {
        Wave wave = new Wave(12.0);
        System.out.println(wave.heightAt(100));
    }
}`,
  },
  {
    lang: "html",
    code: `<!-- index.html -->
<header class="hero">
  <h1>shriya nichenametla</h1>
  <nav>
    <a href="/about">about</a>
    <a href="/experience">experience</a>
    <a href="/contact">contact</a>
  </nav>
</header>`,
  },
  {
    lang: "csharp",
    code: `// Ocean.cs
using System.Linq;

public record Shell(string Color, int Swirls);

public static class Ocean
{
    public static IEnumerable<Shell> Collect(int count)
    {
        var rng = new Random();
        return Enumerable.Range(0, count)
            .Select(i => new Shell("gold", rng.Next(2, 5)));
    }
}`,
  },
  {
    lang: "css",
    code: `/* styles.css */
:root {
  --ink: #0f2fd0;
  --sky: #98b5e8;
  --sand: #e5d072;
}

.hero h1 {
  color: var(--ink);
  font-size: clamp(2rem, 6vw, 5rem);
  transition: transform 200ms ease;
}

.nav a:hover {
  transform: translateX(6px);
}`,
  },
];

const KEYWORDS = new Set(
  (
    "const let var function async await return if else for while in of new class " +
    "public private protected static final void double int float str bool string " +
    "import from using def self this true false null None True False record var " +
    "extends implements interface enum try catch throw yield lambda print"
  ).split(" "),
);

function tokenize(line: string, lang: Lang): Token[] {
  const comment =
    lang === "python"
      ? /^#.*/
      : lang === "html"
        ? /^<!--.*?(-->|$)/
        : /^(\/\/.*|\/\*.*?(\*\/|$))/;
  const tokens: Token[] = [];
  let rest = line;
  while (rest.length) {
    let m: RegExpMatchArray | null;
    if ((m = rest.match(comment))) tokens.push({ text: m[0], kind: "com" });
    else if (
      (m = rest.match(/^("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?|`[^`]*`?)/))
    )
      tokens.push({ text: m[0], kind: "str" });
    else if (
      (m = rest.match(/^#[0-9a-fA-F]{3,6}\b|^\d+(\.\d+)?(ms|px|rem|vw)?/))
    )
      tokens.push({ text: m[0], kind: "num" });
    else if ((m = rest.match(/^[A-Za-z_][\w-]*/)))
      tokens.push({
        text: m[0],
        kind:
          KEYWORDS.has(m[0]) ||
          (lang === "html" &&
            /<\/?$/.test(line.slice(0, line.length - rest.length)))
            ? "kw"
            : "plain",
      });
    else tokens.push({ text: (m = rest.match(/^(\s+|.)/))![0], kind: "plain" });
    rest = rest.slice(m![0].length);
  }
  return tokens;
}

// Every line of every snippet, in order, with a blank line between snippets.
const LINES: Token[][] = SNIPPETS.flatMap(({ lang, code }) => [
  ...code.split("\n").map((l) => tokenize(l, lang)),
  [],
]);
const lineLength = (line: Token[]) =>
  line.reduce((n, t) => n + t.text.length, 0);

const COLORS: Record<Token["kind"], string> = {
  kw: "text-white",
  str: "text-[#E5D072]",
  num: "text-[#E5D072]",
  com: "text-[#98B5E8]/80",
  plain: "text-[#c9d8f7]",
};

function Line({ tokens, chars }: { tokens: Token[]; chars?: number }) {
  let remaining = chars ?? Infinity;
  const out = [];
  for (let i = 0; i < tokens.length && remaining > 0; i++) {
    const text = tokens[i].text.slice(0, remaining);
    remaining -= text.length;
    out.push(
      <span key={i} className={COLORS[tokens[i].kind]}>
        {text}
      </span>,
    );
  }
  return <>{out}</>;
}

// Follows the left edge of the dark-blue wave (sampled from the Figma path)
// so the text flows along the curve.
const WAVE_EDGE =
  "polygon(0% 0%, 91.12% 0%, 91.09% 4.91%, 90.93% 10.24%, 90.58% 15.88%, 90.03% 21.7%, 89.25% 27.58%, 88.2% 33.39%, 86.87% 39.01%, 85.21% 44.32%, 83.2% 49.19%, 80.82% 53.5%, 78.03% 57.13%, 74.8% 59.96%, 71.42% 62.29%, 68.16% 64.63%, 65.04% 67.03%, 62.09% 69.53%, 59.34% 72.2%, 56.8% 75.08%, 54.52% 78.24%, 52.51% 81.72%, 50.82% 85.58%, 49.45% 89.88%, 48.45% 94.67%, 47.83% 100%, 0% 100%)";

export default function CodeRain({ className = "" }: { className?: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [maxLines, setMaxLines] = useState(0);
  // `line` counts up forever; LINES is indexed modulo its length.
  const [pos, setPos] = useState({ line: 0, ch: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      const lh = parseFloat(getComputedStyle(box).lineHeight) || 16;
      setMaxLines(Math.max(1, Math.floor(box.clientHeight / lh) - 1));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReducedMotion(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", onMq);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let pause = 0;
    const id = setInterval(() => {
      if (pause > 0) {
        pause--;
        return;
      }
      setPos(({ line, ch }) => {
        const len = lineLength(LINES[line % LINES.length]);
        if (ch >= len) {
          pause = len === 0 ? 8 : 3; // linger a bit at line ends / between snippets
          return { line: line + 1, ch: 0 };
        }
        return { line, ch: ch + 1 + Math.floor(Math.random() * 2) };
      });
    }, 32);
    return () => clearInterval(id);
  }, [reducedMotion]);

  const current = reducedMotion ? maxLines : pos.line;
  const first = Math.max(0, current - maxLines + 1);
  const rows = [];
  for (let i = first; i < current; i++) rows.push(i);

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden font-mono text-[10px] leading-[1.6] md:text-[clamp(10px,0.8vw,15px)] ${className}`}
    >
      <div
        className="float-left h-full w-full"
        style={{ shapeOutside: WAVE_EDGE, shapeMargin: "1rem" }}
      />
      {maxLines > 0 &&
        rows.map((i) => (
          <div key={i} className="whitespace-pre">
            <Line tokens={LINES[i % LINES.length]} />
            {"​"}
          </div>
        ))}
      {maxLines > 0 && !reducedMotion && (
        <div className="whitespace-pre">
          <Line tokens={LINES[pos.line % LINES.length]} chars={pos.ch} />
          <span className="code-cursor ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-[#E5D072]" />
        </div>
      )}
    </div>
  );
}
