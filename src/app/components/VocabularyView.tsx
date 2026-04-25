import { useState } from 'react';
import { getUnitById } from '../data/vocabulary';
import { Volume2, Search } from 'lucide-react';

interface VocabularyViewProps {
  unitId: number;
}

export function VocabularyView({ unitId }: VocabularyViewProps) {
  const unit = getUnitById(unitId);
  const [searchTerm, setSearchTerm] = useState('');

  if (!unit) {
    return <div>Unit không tồn tại</div>;
  }

  const filteredVocabulary = unit.vocabulary.filter(vocab =>
    vocab.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vocab.meaning.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePlayAudio = (word: string) => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  };

  return (
    <div>
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{unit.title}</h2>
        <p className="text-gray-600 mb-4">{unit.topic}</p>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm từ vựng..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredVocabulary.map((vocab) => (
          <div
            key={vocab.id}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl font-bold text-indigo-600">
                    {vocab.word}
                  </h3>
                  <button
                    onClick={() => handlePlayAudio(vocab.word)}
                    className="p-2 hover:bg-gray-100 rounded-full transition"
                    aria-label="Phát âm"
                  >
                    <Volume2 className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                <div className="flex items-center gap-3 text-gray-600 mb-3">
                  <span className="text-sm italic">{vocab.pronunciation}</span>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {vocab.partOfSpeech}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <span className="font-semibold text-gray-700">Nghĩa: </span>
                <span className="text-gray-600">{vocab.meaning}</span>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-start gap-2 mb-1">
                  <p className="text-gray-700 italic flex-1">
                    "{vocab.example}"
                  </p>
                  <button
                    onClick={() => handlePlayAudio(vocab.example)}
                    className="p-1.5 hover:bg-gray-200 rounded-full transition flex-shrink-0"
                    aria-label="Đọc câu ví dụ"
                  >
                    <Volume2 className="w-4 h-4 text-indigo-600" />
                  </button>
                </div>
                <p className="text-gray-600 text-sm">
                  → {vocab.exampleTranslation}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredVocabulary.length === 0 && (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <p className="text-gray-500">Không tìm thấy từ vựng nào.</p>
        </div>
      )}
    </div>
  );
}