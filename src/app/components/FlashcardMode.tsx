import { useState } from 'react';
import { getUnitById } from '../data/vocabulary';
import { ChevronLeft, ChevronRight, RotateCcw, Volume2 } from 'lucide-react';

interface FlashcardModeProps {
  unitId: number;
}

export function FlashcardMode({ unitId }: FlashcardModeProps) {
  const unit = getUnitById(unitId);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!unit || unit.vocabulary.length === 0) {
    return <div>Không có từ vựng</div>;
  }

  const currentVocab = unit.vocabulary[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % unit.vocabulary.length);
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + unit.vocabulary.length) % unit.vocabulary.length);
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handlePlayAudio = (word: string) => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="max-w-2xl mx-auto px-2 sm:px-0">
      <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 sm:mb-4">
          <h2 className="text-lg sm:text-2xl font-bold text-gray-800">{unit.title}</h2>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition text-sm sm:text-base"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Bắt đầu lại</span>
            <span className="sm:hidden">Làm lại</span>
          </button>
        </div>
        <p className="text-gray-600 text-sm sm:text-base">
          Thẻ {currentIndex + 1} / {unit.vocabulary.length}
        </p>
      </div>

      <div className="perspective-1000">
        <div
          onClick={() => setIsFlipped(!isFlipped)}
          className="relative w-full cursor-pointer transition-transform duration-500 transform-style-3d"
          style={{
            height: 'calc(100vh - 340px)',
            minHeight: '400px',
            maxHeight: '500px',
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
          }}
        >
          {/* Front of card */}
          <div
            className="absolute w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col items-center justify-center"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden'
            }}
          >
            <div className="text-center w-full px-2">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white break-words max-w-full">
                  {currentVocab.word}
                </h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlayAudio(currentVocab.word);
                  }}
                  className="p-3 bg-white/20 hover:bg-white/30 rounded-full transition flex-shrink-0"
                >
                  <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </button>
              </div>
              <p className="text-lg sm:text-xl text-white/90 mb-6 sm:mb-8">{currentVocab.pronunciation}</p>
              <p className="text-sm sm:text-base text-white/80">
                <span className="sm:hidden">Chạm để xem nghĩa</span>
                <span className="hidden sm:inline">Nhấp để xem nghĩa</span>
              </p>
            </div>
          </div>

          {/* Back of card */}
          <div
            className="absolute w-full h-full bg-white rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col justify-center overflow-y-auto"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)'
            }}
          >
            <div className="space-y-4 sm:space-y-6">
              <div>
                <span className="text-xs sm:text-sm font-semibold text-gray-500 uppercase">
                  {currentVocab.partOfSpeech}
                </span>
                <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-2 break-words">
                  {currentVocab.meaning}
                </p>
              </div>

              <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                <p className="text-sm sm:text-base text-gray-700 italic mb-2 leading-relaxed">
                  "{currentVocab.example}"
                </p>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  → {currentVocab.exampleTranslation}
                </p>
              </div>

              <p className="text-center text-gray-400 text-xs sm:text-sm">
                <span className="sm:hidden">Chạm để trở lại</span>
                <span className="hidden sm:inline">Nhấp để trở lại</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
        <button
          onClick={handlePrevious}
          className="flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-3 bg-white rounded-lg shadow-md hover:shadow-lg transition active:scale-95 touch-manipulation"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="hidden sm:inline">Trước</span>
        </button>

        <div className="flex gap-1.5 sm:gap-2 overflow-x-auto max-w-[200px] sm:max-w-none px-2">
          {unit.vocabulary.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                setIsFlipped(false);
              }}
              className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition flex-shrink-0 ${
                index === currentIndex ? 'bg-indigo-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-3 bg-white rounded-lg shadow-md hover:shadow-lg transition active:scale-95 touch-manipulation"
        >
          <span className="hidden sm:inline">Tiếp</span>
          <span className="sm:hidden">›</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}