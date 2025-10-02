interface LanguageSelectorProps {
  onLanguageSelect: (language: 'en' | 'pt') => void;
}

export function LanguageSelector({ onLanguageSelect }: LanguageSelectorProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 text-center">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Choose your language / Escolha seu idioma
        </h2>
        
        <div className="flex justify-center gap-8">
          <button
            onClick={() => onLanguageSelect('en')}
            className="flex flex-col items-center p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors group"
          >
            <div className="text-4xl mb-3">🇺🇸</div>
            <span className="font-semibold text-gray-700 group-hover:text-blue-600">
              English
            </span>
          </button>
          
          <button
            onClick={() => onLanguageSelect('pt')}
            className="flex flex-col items-center p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors group"
          >
            <div className="text-4xl mb-3">🇧🇷</div>
            <span className="font-semibold text-gray-700 group-hover:text-blue-600">
              Português
            </span>
          </button>
        </div>
        
        <p className="text-sm text-gray-500 mt-6">
          You can change this later in settings / Você pode alterar depois nas configurações
        </p>
      </div>
    </div>
  );
}