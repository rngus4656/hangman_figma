interface WordDisplayProps {
  word: string;
  guessedLetters: string[];
}

export function WordDisplay({ word, guessedLetters }: WordDisplayProps) {
  return (
    <div className="flex gap-3 mb-8">
      {word.split("").map((letter, index) => (
        <div
          key={index}
          className="border-b-4 border-foreground min-w-[2rem] h-12 flex items-center justify-center"
        >
          <span className="text-3xl">
            {guessedLetters.includes(letter) ? letter : ""}
          </span>
        </div>
      ))}
    </div>
  );
}