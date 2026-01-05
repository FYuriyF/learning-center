export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Заголовок */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🎉 Tailwind CSS v4 + Next.js 15
          </h1>
          <p className="text-gray-600 text-lg">
            Без <code>postcss.config.js</code>! Без додаткових залежностей!
          </p>
        </div>

        {/* Тестова сітка */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Картка 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
            <div className="text-blue-600 text-2xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Zero Config
            </h3>
            <p className="text-gray-600">
              Tailwind v4 працює з Next.js 15 без конфігурацій
            </p>
          </div>

          {/* Картка 2 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
            <div className="text-green-600 text-2xl mb-4">🎨</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Кольори працюють
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-blue-500 text-white rounded-full text-sm">
                Синій
              </span>
              <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm">
                Червоний
              </span>
              <span className="px-3 py-1 bg-green-500 text-white rounded-full text-sm">
                Зелений
              </span>
            </div>
          </div>

          {/* Картка 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
            <div className="text-purple-600 text-2xl mb-4">📱</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Responsive</h3>
            <p className="text-gray-600">
              3 колонки на десктопі, 1 на мобільному
            </p>
            <div className="mt-4 text-sm text-gray-500">
              (Змініть розмір вікна)
            </div>
          </div>
        </div>

        {/* Тест утиліт */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Тест Tailwind утиліт:
          </h2>

          <div className="space-y-6">
            {/* Flexbox */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Flexbox
              </h3>
              <div className="flex items-center space-x-4 p-4 bg-gray-100 rounded-lg">
                <div className="w-12 h-12 bg-blue-500 rounded-lg"></div>
                <div className="w-12 h-12 bg-green-500 rounded-lg"></div>
                <div className="w-12 h-12 bg-purple-500 rounded-lg"></div>
              </div>
            </div>

            {/* Spacing */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Spacing
              </h3>
              <div className="space-y-3">
                <div className="h-4 bg-gray-300 rounded"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-4 bg-gray-300 rounded w-1/2"></div>
              </div>
            </div>

            {/* Typography */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Типографіка
              </h3>
              <div className="space-y-2">
                <p className="text-xs text-gray-600">Текст xs</p>
                <p className="text-sm text-gray-600">Текст sm</p>
                <p className="text-base text-gray-600">Текст base</p>
                <p className="text-lg text-gray-600">Текст lg</p>
              </div>
            </div>
          </div>
        </div>

        {/* Інформація */}
        <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">
            🎯 Tailwind v4 працює правильно якщо:
          </h3>
          <ul className="space-y-2 text-blue-700">
            <li>✅ Ви бачите кольорові блоки вище</li>
            <li>✅ Картки мають тінь та закруглення</li>
            <li>✅ Grid міняється при зміні розміру вікна</li>
            <li>✅ Текст має різні розміри</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
