import { useState } from 'react';
import { UnitList } from './components/UnitList';
import { VocabularyView } from './components/VocabularyView';
import { FlashcardMode } from './components/FlashcardMode';
import { QuizMode } from './components/QuizMode';
import { BookOpen, Menu, X } from 'lucide-react';

type ViewMode = 'units' | 'vocabulary' | 'flashcard' | 'quiz';

export default function App() {
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('units');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleUnitSelect = (unitId: number) => {
    setSelectedUnit(unitId);
    setViewMode('vocabulary');
    setMenuOpen(false);
  };

  const handleBackToUnits = () => {
    setViewMode('units');
    setSelectedUnit(null);
    setMenuOpen(false);
  };

  const handleModeChange = (mode: ViewMode) => {
    setViewMode(mode);
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-800">Global Success 10</h1>
              <p className="text-sm text-gray-500">English Vocabulary Learning</p>
            </div>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && selectedUnit !== null && (
          <div className="lg:hidden border-t bg-white">
            <div className="max-w-6xl mx-auto px-4 py-2 flex flex-col gap-2">
              <button
                onClick={handleBackToUnits}
                className="px-4 py-2 text-left rounded-lg hover:bg-gray-100"
              >
                ← Trở về danh sách Unit
              </button>
              <button
                onClick={() => handleModeChange('vocabulary')}
                className={`px-4 py-2 text-left rounded-lg ${
                  viewMode === 'vocabulary' ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-gray-100'
                }`}
              >
                📚 Danh sách từ vựng
              </button>
              <button
                onClick={() => handleModeChange('flashcard')}
                className={`px-4 py-2 text-left rounded-lg ${
                  viewMode === 'flashcard' ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-gray-100'
                }`}
              >
                🎴 Flashcard
              </button>
              <button
                onClick={() => handleModeChange('quiz')}
                className={`px-4 py-2 text-left rounded-lg ${
                  viewMode === 'quiz' ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-gray-100'
                }`}
              >
                ✅ Kiểm tra
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex gap-6">
          {/* Sidebar - Desktop */}
          {selectedUnit !== null && (
            <aside className="hidden lg:block w-64 bg-white rounded-xl shadow-lg p-4 h-fit sticky top-24">
              <button
                onClick={handleBackToUnits}
                className="w-full mb-4 px-4 py-2 text-left rounded-lg hover:bg-gray-100 text-gray-700"
              >
                ← Trở về danh sách
              </button>
              <nav className="flex flex-col gap-2">
                <button
                  onClick={() => handleModeChange('vocabulary')}
                  className={`px-4 py-3 text-left rounded-lg transition ${
                    viewMode === 'vocabulary'
                      ? 'bg-indigo-600 text-white'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  📚 Danh sách từ vựng
                </button>
                <button
                  onClick={() => handleModeChange('flashcard')}
                  className={`px-4 py-3 text-left rounded-lg transition ${
                    viewMode === 'flashcard'
                      ? 'bg-indigo-600 text-white'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  🎴 Flashcard
                </button>
                <button
                  onClick={() => handleModeChange('quiz')}
                  className={`px-4 py-3 text-left rounded-lg transition ${
                    viewMode === 'quiz'
                      ? 'bg-indigo-600 text-white'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  ✅ Kiểm tra
                </button>
              </nav>
            </aside>
          )}

          {/* Main Content */}
          <div className="flex-1">
            {viewMode === 'units' && (
              <UnitList onUnitSelect={handleUnitSelect} />
            )}
            {viewMode === 'vocabulary' && selectedUnit !== null && (
              <VocabularyView unitId={selectedUnit} />
            )}
            {viewMode === 'flashcard' && selectedUnit !== null && (
              <FlashcardMode unitId={selectedUnit} />
            )}
            {viewMode === 'quiz' && selectedUnit !== null && (
              <QuizMode unitId={selectedUnit} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
