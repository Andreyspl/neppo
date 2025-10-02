interface QuickRepliesProps {
  options: string[];
  onOptionClick: (option: string) => void;
  disabled?: boolean;
}

export function QuickReplies({ options, onOptionClick, disabled }: QuickRepliesProps) {
  if (options.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3 mt-4 mb-4 px-4">
      {options.map((option, index) => (
        <button
          key={index}
          onClick={() => onOptionClick(option)}
          disabled={disabled}
          className={`px-4 py-2 text-sm font-medium rounded-lg border-2 transition-all duration-200 shadow-sm ${
            disabled
              ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
              : 'bg-white text-blue-700 border-blue-200 hover:bg-blue-50 hover:border-blue-400 hover:shadow-md active:bg-blue-100 active:scale-95'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}