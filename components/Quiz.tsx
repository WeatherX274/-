
import React, { useState } from 'react';
import { Question } from '../types';
import { Trophy, ArrowRight, RefreshCw, CheckCircle2, XCircle } from 'lucide-react';

interface QuizProps {
  questions: Question[];
  onRestart: () => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onRestart }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const currentQuestion = questions[currentStep];

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    if (index === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentStep + 1 < questions.length) {
      setCurrentStep(currentStep + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  if (showResult) {
    const percentage = (score / questions.length) * 100;
    return (
      <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 text-center animate-fadeIn max-w-2xl mx-auto">
        <div className="w-24 h-24 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Trophy size={48} />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">ทดสอบเสร็จสิ้น!</h2>
        <p className="text-slate-500 mb-8 text-lg">มาดูกันว่าคุณทำได้กี่คะแนน</p>
        
        <div className="mb-10">
          <div className="text-6xl font-black text-indigo-600 mb-2">{score} / {questions.length}</div>
          <div className="text-xl text-slate-600">({percentage}%)</div>
        </div>

        <div className="p-6 bg-slate-50 rounded-2xl mb-8">
          <p className="text-slate-700 leading-relaxed italic">
            {percentage >= 80 ? "ยอดเยี่ยมมาก! คุณเข้าใจเรื่องสมการอย่างถ่องแท้แล้ว" : 
             percentage >= 50 ? "ทำได้ดี! ลองทบทวนเนื้อหาอีกนิดเพื่อความแม่นยำ" : 
             "ไม่ต้องเสียใจนะ! ลองกลับไปอ่านบทเรียนใหม่และพยายามอีกครั้ง"}
          </p>
        </div>

        <button 
          onClick={resetQuiz}
          className="flex items-center justify-center gap-2 w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
        >
          <RefreshCw size={20} />
          เริ่มทำใหม่
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto animate-fadeIn">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-bold text-indigo-600 uppercase tracking-wider">คำถามข้อที่ {currentStep + 1}</span>
          <span className="text-sm text-slate-400 font-medium">{currentStep + 1} จาก {questions.length}</span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-500 transition-all duration-300 ease-out"
            style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-8 leading-snug">
          {currentQuestion.question}
        </h3>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            let statusClasses = "border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30";
            if (isAnswered) {
              if (idx === currentQuestion.correctAnswer) {
                statusClasses = "bg-green-50 border-green-500 text-green-700";
              } else if (idx === selectedAnswer) {
                statusClasses = "bg-red-50 border-red-500 text-red-700";
              } else {
                statusClasses = "opacity-50 border-slate-100";
              }
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleAnswer(idx)}
                className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center justify-between group ${statusClasses}`}
              >
                <span className="font-medium text-lg">{option}</span>
                {isAnswered && idx === currentQuestion.correctAnswer && <CheckCircle2 className="text-green-600" size={24} />}
                {isAnswered && idx === selectedAnswer && idx !== currentQuestion.correctAnswer && <XCircle className="text-red-600" size={24} />}
              </button>
            );
          })}
        </div>
      </div>

      {isAnswered && (
        <div className="bg-white p-6 rounded-2xl border-2 border-indigo-100 shadow-sm animate-slideUp mb-6">
          <h4 className="font-bold text-indigo-900 mb-1 flex items-center gap-2">
            คำอธิบายเพิ่มเติม
          </h4>
          <p className="text-slate-600">{currentQuestion.explanation}</p>
        </div>
      )}

      {isAnswered && (
        <button
          onClick={handleNext}
          className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-black transition-colors flex items-center justify-center gap-2 shadow-xl shadow-slate-200"
        >
          {currentStep + 1 === questions.length ? "ดูผลคะแนน" : "ข้อถัดไป"}
          <ArrowRight size={20} />
        </button>
      )}
    </div>
  );
};

export default Quiz;
