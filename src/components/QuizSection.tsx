import React, { useState } from "react";
import { Quiz } from "../types";
import { Check, X, HelpCircle, ArrowRight, Award, RotateCcw } from "lucide-react";

interface QuizSectionProps {
  quiz: Quiz;
  onComplete: (score: number) => void;
  key?: string;
}

export default function QuizSection({ quiz, onComplete }: QuizSectionProps) {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [correctAnswersList, setCorrectAnswersList] = useState<boolean[]>([]);
  const [showSummary, setShowSummary] = useState<boolean>(false);

  const currentQuestion = quiz.questions[currentIdx];
  const totalQuestions = quiz.questions.length;

  // Handle choice selection
  const handleSelectOption = (idx: number) => {
    if (hasSubmitted) return;
    setSelectedOpt(idx);
  };

  // Submit answer
  const handleSubmitAnswer = () => {
    if (selectedOpt === null || hasSubmitted) return;
    setHasSubmitted(true);
    const isCorrect = selectedOpt === currentQuestion.correctAnswer;
    setCorrectAnswersList([...correctAnswersList, isCorrect]);
  };

  // Next Question
  const handleNextQuestion = () => {
    if (currentIdx + 1 < totalQuestions) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOpt(null);
      setHasSubmitted(false);
    } else {
      // Show summary calculating score
      setShowSummary(true);
      const rightCount = correctAnswersList.filter(item => item === true).length;
      const finalScoreStringVal = Math.round((rightCount / totalQuestions) * 100);
      onComplete(finalScoreStringVal);
    }
  };

  // Retry quiz
  const handleResetQuiz = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setHasSubmitted(false);
    setCorrectAnswersList([]);
    setShowSummary(false);
  };

  const currentScore = Math.round(
    (correctAnswersList.filter(item => item === true).length / totalQuestions) * 100
  );

  // Completed State UI
  if (showSummary) {
    const passed = currentScore >= 80;
    return (
      <div className="bg-white rounded-[20px] p-8 shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-gray-100 text-center space-y-6">
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 bg-[#EAF7EA] text-[#00AA13] rounded-full flex items-center justify-center mb-4">
            <Award size={40} className="animate-bounce" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Quiz Selesai!</h3>
          <p className="text-sm text-gray-500 mt-1">
            Evaluasi pemahaman untuk modul <span className="font-extrabold text-[#00AA13]">{quiz.title}</span>
          </p>
        </div>

        {/* Big score indicator */}
        <div className="bg-[#F8FAF8] border border-gray-150 rounded-2xl py-6 px-12 max-w-xs mx-auto animate-pulse">
          <span className="text-xs uppercase font-extrabold tracking-wider text-gray-400 block">Skor Anda</span>
          <span className="text-5xl font-black text-gray-900 font-mono block mt-1">{currentScore}%</span>
          <span className={`text-xs font-bold ${passed ? "text-[#00AA13]" : "text-amber-600"} mt-2 block`}>
            {passed ? "Lulus dengan Sempurna!" : "Silakan Coba Lagi untuk Skor Sempurna!"}
          </span>
        </div>

        <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
          {passed
            ? "Materi telah Anda kuasai dengan baik. Silakan lanjutkan pembelajaran Anda ke modul modul yang lain."
            : "Ada beberapa konsep yang perlu Anda tinjau kembali. Jangan berkecil hati, matematika diskrit membutuhkan ketekunan!"}
        </p>

        <div className="flex gap-2 justify-center pt-2">
          <button
            onClick={handleResetQuiz}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw size={14} />
            <span>Ulangi Quiz</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[20px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-gray-100 space-y-6 relative overflow-hidden">
      {/* Background visual elements */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,170,19,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,170,19,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      {/* Quiz Top bar header */}
      <div className="flex justify-between items-center relative z-10">
        <div>
          <span className="text-[#00AA13] text-xs font-bold uppercase tracking-wider block">Quiz Berjalan</span>
          <h3 className="text-sm font-black text-gray-900 mt-0.5">{quiz.title}</h3>
        </div>
        <span className="text-xs font-bold font-mono text-gray-400 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-100">
          Soal {currentIdx + 1} dari {totalQuestions}
        </span>
      </div>

      {/* Progress slider bar */}
      <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden relative z-10">
        <div 
          className="bg-[#00AA13] h-full transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / totalQuestions) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="space-y-4 relative z-10 pt-2">
        <div className="p-4 bg-[#F8FAF8] border border-gray-150 rounded-2xl">
          <p className="text-sm sm:text-base font-extrabold text-gray-900 leading-relaxed font-sans">
            {currentQuestion.question}
          </p>
        </div>

        {/* Options */}
        <div className="space-y-2">
          {currentQuestion.options.map((option, oIdx) => {
            const isSelected = selectedOpt === oIdx;
            const isCorrectAnswer = currentQuestion.correctAnswer === oIdx;

            let cardStyles = "border-gray-200 bg-white hover:border-gray-300";
            if (isSelected) {
              cardStyles = "border-gray-900 bg-gray-50";
            }
            if (hasSubmitted) {
              if (isCorrectAnswer) {
                cardStyles = "border-[#00AA13] bg-[#00AA13]/10 text-gray-900";
              } else if (isSelected) {
                cardStyles = "border-red-500 bg-red-50 text-gray-900";
              } else {
                cardStyles = "border-gray-100 bg-white opacity-60";
              }
            }

            return (
              <button
                key={oIdx}
                onClick={() => handleSelectOption(oIdx)}
                disabled={hasSubmitted}
                className={`w-full text-left p-3.5 rounded-xl border-2 font-medium text-xs sm:text-sm transition-all flex items-start gap-3 ${cardStyles}`}
              >
                {/* Visual marker */}
                <div 
                  className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                    isSelected ? "bg-gray-900 text-white border-black" : "bg-white border-gray-300"
                  } ${hasSubmitted && isCorrectAnswer ? "!bg-[#00AA13] !border-[#00C853]" : ""}`}
                >
                  {hasSubmitted && isCorrectAnswer ? (
                    <Check size={12} className="text-white" />
                  ) : hasSubmitted && isSelected ? (
                    <X size={12} className="text-white bg-red-500 rounded-full" />
                  ) : (
                    <span className="text-[10px] font-bold">{String.fromCharCode(65 + oIdx)}</span>
                  )}
                </div>

                <span className="font-extrabold">{option}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Explanation Box */}
      {hasSubmitted && (
        <div className="p-4 rounded-2xl bg-[#F8FAF8] border border-gray-200 text-xs text-gray-700 animate-slideUp space-y-1 relative z-10">
          <span className="font-black text-gray-900 uppercase tracking-wide flex items-center gap-1">
            <HelpCircle size={14} className="text-[#00AA13]" /> Pembahasan Matematika:
          </span>
          <p className="leading-relaxed text-gray-650">{currentQuestion.explanation}</p>
        </div>
      )}

      {/* Footer bar triggers */}
      <div className="pt-2 flex justify-end relative z-10 border-t border-gray-100">
        {!hasSubmitted ? (
          <button
            onClick={handleSubmitAnswer}
            disabled={selectedOpt === null}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
              selectedOpt !== null
                ? "bg-[#00AA13] hover:bg-[#009112] text-white cursor-pointer"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            Kirim Jawaban
          </button>
        ) : (
          <button
            onClick={handleNextQuestion}
            className="bg-gray-900 hover:bg-black text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2"
          >
            <span>{currentIdx + 1 === totalQuestions ? "Selesaikan Quiz" : "Berikutnya"}</span>
            <ArrowRight size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
