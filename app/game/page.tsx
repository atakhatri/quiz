"use client";

import QuizInterface from "@/components/quiz-interface";
import useQuiz from "@/hooks/useQuiz";

export default function GamePage() {
  const quiz = useQuiz();

  return <QuizInterface quiz={quiz} />;
}
