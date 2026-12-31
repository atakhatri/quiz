"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import questions from "@/data/set";

type Question = (typeof questions)[number];

export type QuizController = {
  currentQuestionIndex: number;
  currentQuestion: Question;
  selectedAnswer: number | null;
  questionCount: number;
  score: number;
  showExitConfirmation: boolean;
  showResults: boolean;
  selectAnswer: (optionIndex: number) => void;
  previousQuestion: () => void;
  nextQuestion: () => void;
  openExitConfirmation: () => void;
  closeExitConfirmation: () => void;
  goHome: () => void;
  resetQuiz: () => void;
};

export default function useQuiz(): QuizController {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Array<number | null>>(
    questions.map(() => null),
  );
  const [showExitConfirmation, setShowExitConfirmation] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const selectedAnswer = answers[currentQuestionIndex];
  const score = answers.reduce<number>(
    (total, answer, index) =>
      total + Number(answer === questions[index].correct),
    0,
  );

  function selectAnswer(optionIndex: number) {
    setAnswers((currentAnswers) =>
      currentAnswers.map((answer, index) =>
        index === currentQuestionIndex ? optionIndex : answer,
      ),
    );
  }

  function previousQuestion() {
    setCurrentQuestionIndex((current) => Math.max(0, current - 1));
  }

  function nextQuestion() {
    if (selectedAnswer === null) return;

    if (currentQuestionIndex === questions.length - 1) {
      setShowResults(true);
      return;
    }

    setCurrentQuestionIndex((current) => current + 1);
  }

  function resetQuiz() {
    setAnswers(questions.map(() => null));
    setCurrentQuestionIndex(0);
    setShowExitConfirmation(false);
    setShowResults(false);
  }

  function goHome() {
    resetQuiz();
    router.push("/");
  }

  return {
    currentQuestionIndex,
    currentQuestion: questions[currentQuestionIndex],
    selectedAnswer,
    questionCount: questions.length,
    score,
    showExitConfirmation,
    showResults,
    selectAnswer,
    previousQuestion,
    nextQuestion,
    openExitConfirmation: () => setShowExitConfirmation(true),
    closeExitConfirmation: () => setShowExitConfirmation(false),
    goHome,
    resetQuiz,
  };
}
