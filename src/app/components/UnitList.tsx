import { units } from '../data/vocabulary';
import { BookOpen, ArrowRight } from 'lucide-react';

interface UnitListProps {
  onUnitSelect: (unitId: number) => void;
}

const unitColors = [
  {
    gradient: 'from-emerald-500 to-teal-600',
    hover: 'hover:from-emerald-600 hover:to-teal-700',
    text: 'emerald-100',
    button: 'emerald-600'
  },
  {
    gradient: 'from-blue-500 to-cyan-600',
    hover: 'hover:from-blue-600 hover:to-cyan-700',
    text: 'blue-100',
    button: 'blue-600'
  },
  {
    gradient: 'from-violet-500 to-purple-600',
    hover: 'hover:from-violet-600 hover:to-purple-700',
    text: 'violet-100',
    button: 'violet-600'
  },
  {
    gradient: 'from-orange-500 to-rose-600',
    hover: 'hover:from-orange-600 hover:to-rose-700',
    text: 'orange-100',
    button: 'orange-600'
  },
  {
    gradient: 'from-pink-500 to-fuchsia-600',
    hover: 'hover:from-pink-600 hover:to-fuchsia-700',
    text: 'pink-100',
    button: 'pink-600'
  }
];

export function UnitList({ onUnitSelect }: UnitListProps) {
  return (
    <div>
      <div className="mb-10">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">Học từ vựng Tiếng Anh 10</h2>
        <p className="text-lg text-gray-600">
          Nội dung theo sách giáo khoa Global Success 10 - Bộ Giáo Dục và Đào Tạo
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {units.map((unit, index) => {
          const colors = unitColors[index % unitColors.length];
          return (
            <div
              key={unit.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-1"
              onClick={() => onUnitSelect(unit.id)}
            >
              <div className={`bg-gradient-to-br ${colors.gradient} ${colors.hover} p-8 text-white transition-all duration-300`}>
                <div className="flex items-start gap-4 mb-3">
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg">
                    <BookOpen className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold leading-tight mb-2">
                      {unit.title}
                    </h3>
                    <p className={`text-${colors.text} text-lg font-medium`}>
                      {unit.topic}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-b from-gray-50 to-white">
                <p className="text-gray-700 mb-5 text-base leading-relaxed">
                  {unit.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-gray-800">
                      {unit.vocabulary.length}
                    </span>
                    <span className="text-sm text-gray-600">từ vựng</span>
                  </div>
                  <button className={`flex items-center gap-2 text-${colors.button} font-bold group-hover:gap-3 transition-all text-lg`}>
                    Học ngay
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-lg p-8 border-2 border-blue-100">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <span className="text-3xl">📖</span>
          Hướng dẫn sử dụng
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="text-3xl mb-3">📚</div>
            <h4 className="font-bold text-gray-800 mb-2 text-lg">Danh sách từ vựng</h4>
            <p className="text-gray-600">Xem tất cả từ vựng với nghĩa và ví dụ minh họa</p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="text-3xl mb-3">🎴</div>
            <h4 className="font-bold text-gray-800 mb-2 text-lg">Flashcard</h4>
            <p className="text-gray-600">Học từ vựng bằng thẻ ghi nhớ tương tác 3D</p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="text-3xl mb-3">✅</div>
            <h4 className="font-bold text-gray-800 mb-2 text-lg">Kiểm tra</h4>
            <p className="text-gray-600">Làm bài quiz để đánh giá khả năng ghi nhớ</p>
          </div>
        </div>
      </div>
    </div>
  );
}