import Link from "next/link";
import { LuBrain } from "react-icons/lu";

export default function Home() {
  return (
    <main className="flex z-10 min-h-screen items-center justify-center p-6">
      <section className="text-center">
        <h1 className="mb-6 text-4xl font-bold text-lime-950">Quiz Time</h1>
        <Link
          href="/game"
          className="inline-block rounded-lg bg-lime-800 px-6 py-3 font-semibold text-white transition hover:bg-lime-900"
        >
          Enter Quiz
        </Link>
      </section>
    </main>
  );
}
