"use client";

import { useRouter } from "next/navigation";

const previewNumbers = [
  "5",
  "3",
  "",
  "",
  "7",
  "",
  "",
  "",
  "",
  "6",
  "",
  "",
  "1",
  "9",
  "5",
  "",
  "",
  "",
  "",
  "9",
  "8",
  "",
  "",
  "",
  "",
  "6",
  "",
  "8",
  "",
  "",
  "",
  "6",
  "",
  "",
  "",
  "3",
  "4",
  "",
  "",
  "8",
  "",
  "3",
  "",
  "",
  "1",
  "7",
  "",
  "",
  "",
  "2",
  "",
  "",
  "",
  "6",
  "",
  "6",
  "",
  "",
  "",
  "",
  "2",
  "8",
  "",
  "",
  "",
  "",
  "4",
  "1",
  "9",
  "",
  "",
  "5",
  "",
  "",
  "",
  "",
  "8",
  "",
  "",
  "7",
  "9",
];

function Feature({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-1 hover:border-indigo-400/40">
      <div className="text-xl">{icon}</div>

      <h3 className="mt-3 text-sm font-semibold text-white">{title}</h3>

      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}

export default function Home() {
  const router = useRouter();

  const handlePlay = () => {
    router.push("/game");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-250px] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />

        <div className="absolute bottom-[-200px] left-[-100px] h-[400px] w-[400px] rounded-full bg-purple-600/10 blur-[120px]" />

        <div className="absolute right-[-150px] top-1/3 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      {/* Main Container */}
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-16">
        <div className="grid w-full items-center gap-16 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <section>
            {/* Logo */}
            <div className="mb-8 flex items-center gap-3">
              <div className="grid h-11 w-11 grid-cols-3 gap-1 rounded-xl border border-white/10 bg-white/5 p-2">
                {Array.from({ length: 9 }).map((_, index) => (
                  <div
                    key={index}
                    className={`rounded-sm ${
                      index % 3 === 0 ? "bg-indigo-400" : "bg-white/20"
                    }`}
                  />
                ))}
              </div>

              <div>
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-400">
                  Sudoku
                </p>

                <p className="text-xs text-slate-600">Think. Solve. Master.</p>
              </div>
            </div>

            {/* Heading */}
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-500">
              The classic logic challenge
            </p>

            <h1 className="mt-4 text-6xl font-black leading-none tracking-tight sm:text-7xl">
              Train your
              <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                logic.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-7 text-slate-400 sm:text-lg">
              Fill every cell without repeating a number. Challenge your
              thinking and learn why every move works.
            </p>

            {/* Features */}
            <div className="mt-9 grid grid-cols-3 gap-3">
              <Feature icon="🧩" title="Logic" description="Think ahead" />

              <Feature icon="🧠" title="Strategy" description="Find patterns" />

              <Feature icon="💡" title="Learn" description="Understand moves" />
            </div>

            {/* Button */}
            <div className="mt-10">
              <button
                onClick={handlePlay}
                className="rounded-2xl bg-indigo-500 px-8 py-4 font-semibold shadow-lg shadow-indigo-500/20 transition hover:-translate-y-1 hover:bg-indigo-400 hover:shadow-indigo-500/40 active:translate-y-0"
              >
                Let's Play
                <span className="ml-3">→</span>
              </button>
            </div>
          </section>

          {/* RIGHT SIDE */}
          <section className="relative flex justify-center">
            {/* Glow */}
            <div className="absolute h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[100px]" />

            {/* Sudoku Card */}
            <div className="relative w-full max-w-[500px] rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
              {/* Header */}
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-600">
                    Sudoku Challenge
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-300">
                    Puzzle #001
                  </p>
                </div>

                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-400">
                  Easy
                </span>
              </div>

              {/* Sudoku Grid */}
              <div className="overflow-hidden rounded-2xl border-2 border-indigo-500/30">
                <div className="grid grid-cols-9">
                  {previewNumbers.map((number, index) => {
                    const row = Math.floor(index / 9);
                    const col = index % 9;

                    const rightBorder =
                      col === 2 || col === 5
                        ? "border-r-2 border-r-indigo-500/30"
                        : "border-r border-r-white/5";

                    const bottomBorder =
                      row === 2 || row === 5
                        ? "border-b-2 border-b-indigo-500/30"
                        : "border-b border-b-white/5";

                    return (
                      <div
                        key={index}
                        className={`flex aspect-square items-center justify-center bg-slate-950 text-sm font-semibold sm:text-base ${rightBorder} ${bottomBorder}`}
                      >
                        {number && (
                          <span className="text-slate-300">{number}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer */}
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-600">Every move matters</p>

                  <p className="mt-1 text-xs text-slate-500">
                    Can you solve it?
                  </p>
                </div>

                <div className="flex gap-1">
                  <span className="h-2 w-2 rounded-full bg-indigo-400" />
                  <span className="h-2 w-2 rounded-full bg-indigo-400/40" />
                  <span className="h-2 w-2 rounded-full bg-indigo-400/20" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-slate-700">
        Logic • Patience • Precision
      </div>
    </main>
  );
}
