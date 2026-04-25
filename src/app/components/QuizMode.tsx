import { useState, useEffect } from 'react';
import { getUnitById, Vocabulary } from '../data/vocabulary';
import { Check, X, RotateCcw, Trophy } from 'lucide-react';

interface QuizModeProps {
  unitId: number;
}

interface Question {
  vocab: Vocabulary;
  options: string[];
  correctAnswer: string;
}

export function QuizMode({ unitId }: QuizModeProps) {
  const unit = getUnitById(unitId);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  useEffect(() => {
    if (unit) {
      generateQuestions();
    }
  }, [unit]);

  const generateQuestions = () => {
    if (!unit) return;

    const generatedQuestions: Question[] = unit.vocabulary.map((vocab) => {
      // Get random wrong answers
      const wrongAnswers = unit.vocabulary
        .filter((v) => v.id !== vocab.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((v) => v.meaning);

      // Combine and shuffle
      const options = [vocab.meaning, ...wrongAnswers].sort(() => Math.random() - 0.5);

      return {
        vocab,
        options,
        correctAnswer: vocab.meaning
      };
    });

    setQuestions(generatedQuestions.sort(() => Math.random() - 0.5));
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnsweredQuestions(0);
    setQuizCompleted(false);
  };

  if (!unit || questions.length === 0) {
    return <div>Đang tải...</div>;
  }

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (answer: string) => {
    if (showResult) return;

    setSelectedAnswer(answer);
    setShowResult(true);

    if (answer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }

    setAnsweredQuestions(answeredQuestions + 1);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    generateQuestions();
    setSelectedAnswer(null);
    setShowResult(false);
  };

  if (quizCompleted) {
    const percentage = Math.round((score / questions.length) * 100);
    
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
          <div className="mb-6">
            <Trophy className="w-24 h-24 mx-auto text-yellow-500" />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Hoàn thành bài kiểm tra!
          </h2>
          
          <div className="mb-8">
            <div className="text-6xl font-bold text-indigo-600 mb-2">
              {percentage}%
            </div>
            <p className="text-xl text-gray-600">
              Bạn trả lời đúng {score}/{questions.length} câu
            </p>
          </div>

          <div className="mb-8">
            {percentage >= 80 && (
              <p className="text-lg text-green-600 font-semibold">
                🎉 Xuất sắc! Bạn đã nắm vững từ vựng!
              </p>
            )}
            {percentage >= 60 && percentage < 80 && (
              <p className="text-lg text-blue-600 font-semibold">
                👍 Tốt! Hãy tiếp tục ôn luyện!
              </p>
            )}
            {percentage < 60 && (
              <p className="text-lg text-orange-600 font-semibold">
                💪 Cố gắng lên! Hãy xem lại từ vựng và thử lại!
              </p>
            )}
          </div>

          <button
            onClick={handleRestart}
            className="flex items-center gap-2 mx-auto px-8 py-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-lg font-semibold"
          >
            <RotateCcw className="w-5 h-5" />
            Làm lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800">{unit.title}</h2>
          <button
            onClick={handleRestart}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
          >
            <RotateCcw className="w-4 h-4" />
            Làm lại
          </button>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <p className="text-gray-600">
            Câu {currentQuestionIndex + 1} / {questions.length}
          </p>
          <p className="text-indigo-600 font-semibold">
            Điểm: {score} / {answeredQuestions}
          </p>
        </div>

        <div className="mt-4 bg-gray-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-indigo-600 h-full transition-all duration-300"
            style={{
              width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`
            }}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="mb-8">
          <p className="text-sm text-gray-500 mb-2">Nghĩa của từ sau đây là gì?</p>
          <h3 className="text-4xl font-bold text-indigo-600 mb-2">
            {currentQuestion.vocab.word}
          </h3>
          <p className="text-gray-600 italic">{currentQuestion.vocab.pronunciation}</p>
        </div>

        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            const isCorrect = option === currentQuestion.correctAnswer;
            const isSelected = option === selectedAnswer;
            
            let buttonClass = 'w-full p-4 text-left rounded-lg border-2 transition-all ';
            
            if (!showResult) {
              buttonClass += 'border-gray-300 hover:border-indigo-400 hover:bg-indigo-50';
            } else if (isCorrect) {
              buttonClass += 'border-green-500 bg-green-50';
            } else if (isSelected && !isCorrect) {
              buttonClass += 'border-red-500 bg-red-50';
            } else {
              buttonClass += 'border-gray-300 opacity-50';
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                disabled={showResult}
                className={buttonClass}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg">{option}</span>
                  {showResult && isCorrect && (
                    <Check className="w-6 h-6 text-green-600" />
                  )}
                  {showResult && isSelected && !isCorrect && (
                    <X className="w-6 h-6 text-red-600" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="mt-6">
            <div className={`p-4 rounded-lg ${
              selectedAnswer === currentQuestion.correctAnswer
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}>
              <p className={`font-semibold mb-2 ${
                selectedAnswer === currentQuestion.correctAnswer
                  ? 'text-green-800'
                  : 'text-red-800'
              }`}>
                {selectedAnswer === currentQuestion.correctAnswer
                  ? '✓ Chính xác!'
                  : '✗ Chưa đúng!'}
              </p>
              <p className="text-gray-700 italic mb-1">
                "{currentQuestion.vocab.example}"
              </p>
              <p className="text-gray-600 text-sm">
                → {currentQuestion.vocab.exampleTranslation}
              </p>
            </div>

            <button
              onClick={handleNext}
              className="w-full mt-4 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold"
            >
              {currentQuestionIndex < questions.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
