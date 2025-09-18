import { Button } from "./ui/button";

interface VirtualKeyboardProps {
  onLetterClick: (letter: string) => void;
  guessedLetters: string[];
  disabled: boolean;
}

const KOREAN_LETTERS = [
  ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ'],
  ['ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'],
  ['ㅏ', 'ㅑ', 'ㅓ', 'ㅕ', 'ㅗ', 'ㅛ', 'ㅜ', 'ㅠ', 'ㅡ', 'ㅣ'],
  ['ㅐ', 'ㅒ', 'ㅔ', 'ㅖ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅢ']
];

export function VirtualKeyboard({ onLetterClick, guessedLetters, disabled }: VirtualKeyboardProps) {
  const getButtonVariant = (letter: string) => {
    if (guessedLetters.includes(letter)) {
      return "secondary";
    }
    return "outline";
  };

  const isLetterDisabled = (letter: string) => {
    return disabled || guessedLetters.includes(letter);
  };

  return (
    <div className="space-y-2">
      {KOREAN_LETTERS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1 justify-center flex-wrap">
          {row.map((letter) => (
            <Button
              key={letter}
              variant={getButtonVariant(letter)}
              size="sm"
              onClick={() => onLetterClick(letter)}
              disabled={isLetterDisabled(letter)}
              className="min-w-[2.5rem] h-10"
            >
              {letter}
            </Button>
          ))}
        </div>
      ))}
    </div>
  );
}