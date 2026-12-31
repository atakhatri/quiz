"use client";

import type { QuizController } from "@/hooks/useQuiz";

type QuizInterfaceProps = {
  quiz: QuizController;
};

export default function QuizInterface({ quiz }: QuizInterfaceProps) {
  return (
    <main className="flex z-10 min-h-screen items-center justify-center bg-stone-100 px-4 py-8 text-slate-900">
      <div className="w-full max-w-2xl">
        <header className="mb-6 grid grid-cols-3 items-center">
          <button
            type="button"
            onClick={quiz.openExitConfirmation}
            className="flex w-fit items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-slate-900"
            aria-label="Return to home"
          >
            <span aria-hidden="true" className="text-xl leading-none">
              ←
            </span>
            Home
          </button>
          <p className="text-center text-sm font-semibold text-slate-500">
            {quiz.currentQuestionIndex + 1}/{quiz.questionCount}
          </p>
          <div />
        </header>

        <section
          aria-labelledby="question-title"
          className="rounded-2xl bg-white p-6 shadow-sm sm:p-10"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-emerald-700">
            Question {quiz.currentQuestionIndex + 1}
          </p>
          <h1
            id="question-title"
            className="mb-8 text-2xl font-bold leading-snug sm:text-3xl"
          >
            {quiz.currentQuestion.question}
          </h1>

          <fieldset className="space-y-3">
            <legend className="sr-only">Choose one answer</legend>
            {quiz.currentQuestion.options.map((option, optionIndex) => (
              <label
                key={option}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                  quiz.selectedAnswer === optionIndex
                    ? "border-emerald-600 bg-emerald-50"
                    : "border-slate-200 hover:border-emerald-300 hover:bg-slate-50"
                }`}
              >
                <input
                  type="radio"
                  name={`question-${quiz.currentQuestionIndex}`}
                  value={optionIndex}
                  checked={quiz.selectedAnswer === optionIndex}
                  onChange={() => quiz.selectAnswer(optionIndex)}
                  className="size-4 accent-emerald-700"
                />
                <span className="text-base">{option}</span>
              </label>
            ))}
          </fieldset>

          <nav
            aria-label="Question navigation"
            className="mt-8 flex justify-between"
          >
            <button
              type="button"
              onClick={quiz.previousQuestion}
              disabled={quiz.currentQuestionIndex === 0}
              className="rounded-lg border border-slate-300 px-5 py-3 font-semibold transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={quiz.nextQuestion}
              disabled={quiz.selectedAnswer === null}
              className="rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {quiz.currentQuestionIndex === quiz.questionCount - 1
                ? "See results"
                : "Next"}
            </button>
          </nav>
        </section>
      </div>

      {quiz.showExitConfirmation && (
        <div className="fixed inset-0 z-10 flex items-center justify-center bg-slate-950/50 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-title"
            className="w-full max-w-sm rounded-2xl bg-white p-7 text-center shadow-xl"
          >
            <h2 id="exit-title" className="text-xl font-bold">
              Return to home?
            </h2>
            <p className="mt-2 text-slate-600">
              Your answers so far will not be saved.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={quiz.closeExitConfirmation}
                className="rounded-lg border border-slate-300 px-4 py-2.5 font-semibold hover:bg-slate-50"
              >
                Keep playing
              </button>
              <button
                type="button"
                onClick={quiz.goHome}
                className="rounded-lg bg-emerald-700 px-4 py-2.5 font-semibold text-white hover:bg-emerald-800"
              >
                Go home
              </button>
            </div>
          </section>
        </div>
      )}

      {quiz.showResults && (
        <div className="fixed inset-0 z-10 flex items-center justify-center bg-slate-950/50 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="results-title"
            className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-xl"
          >
            <h2 id="results-title" className="text-2xl font-bold">
              Quiz complete!
            </h2>
            <p className="mt-3 text-slate-600">Your final score</p>
            <p className="mt-1 text-5xl font-bold text-emerald-700">
              {quiz.score}/{quiz.questionCount}
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={quiz.resetQuiz}
                className="rounded-lg border border-slate-300 px-4 py-2.5 font-semibold hover:bg-slate-50"
              >
                Retake quiz
              </button>
              <button
                type="button"
                onClick={quiz.goHome}
                className="rounded-lg bg-emerald-700 px-4 py-2.5 font-semibold text-white hover:bg-emerald-800"
              >
                Go to home
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
