import { useState, useEffect } from "react";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { HangmanDrawing } from "./components/HangmanDrawing";
import { WordDisplay } from "./components/WordDisplay";
import { VirtualKeyboard } from "./components/VirtualKeyboard";
import { GameStats } from "./components/GameStats";
import { getRandomWord, decomposeKorean } from "./utils/words";

const MAX_WRONG_GUESSES = 6;

export default function App() {
  const [currentWord, setCurrentWord] = useState("");
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [wrongGuessCount, setWrongGuessCount] = useState(0);

  // 게임 초기화
  const startNewGame = () => {
    const newWord = getRandomWord();
    setCurrentWord(newWord);
    setGuessedLetters([]);
    setWrongGuessCount(0);
  };

  // 컴포넌트 마운트 시 새 게임 시작
  useEffect(() => {
    startNewGame();
  }, []);

  // 글자 추측 처리
  const handleLetterGuess = (letter: string) => {
    if (guessedLetters.includes(letter)) return;

    const newGuessedLetters = [...guessedLetters, letter];
    setGuessedLetters(newGuessedLetters);

    // 추측한 글자가 단어에 포함되어 있는지 확인
    const wordLetters = decomposeKorean(currentWord);
    if (!wordLetters.includes(letter)) {
      setWrongGuessCount(prev => prev + 1);
    }
  };

  // 게임 상태 계산
  const wordLetters = decomposeKorean(currentWord);
  const isGameWon = wordLetters.every(letter => guessedLetters.includes(letter));
  const isGameLost = wrongGuessCount >= MAX_WRONG_GUESSES;
  const isGameOver = isGameWon || isGameLost;

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <Card className="mb-8">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">🎯 한국어 행맨 게임</CardTitle>
            <p className="text-muted-foreground">
              단어를 맞춰보세요! 틀릴 때마다 행맨이 그려집니다.
            </p>
          </CardHeader>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* 행맨 그림 */}
          <Card>
            <CardContent className="flex justify-center items-center p-8">
              <HangmanDrawing wrongGuessCount={wrongGuessCount} />
            </CardContent>
          </Card>

          {/* 게임 영역 */}
          <div className="space-y-6">
            {/* 게임 상태 */}
            <Card>
              <CardContent className="p-6">
                <GameStats
                  wrongGuessCount={wrongGuessCount}
                  maxWrongGuesses={MAX_WRONG_GUESSES}
                  isGameWon={isGameWon}
                  isGameLost={isGameLost}
                  currentWord={currentWord}
                />
              </CardContent>
            </Card>

            {/* 단어 표시 */}
            <Card>
              <CardContent className="p-6 text-center">
                <WordDisplay word={currentWord} guessedLetters={guessedLetters} />
              </CardContent>
            </Card>

            {/* 키보드 */}
            <Card>
              <CardContent className="p-6">
                <VirtualKeyboard
                  onLetterClick={handleLetterGuess}
                  guessedLetters={guessedLetters}
                  disabled={isGameOver}
                />
              </CardContent>
            </Card>

            {/* 새 게임 버튼 */}
            <div className="text-center">
              <Button onClick={startNewGame} size="lg" className="px-8">
                🔄 새 게임 시작
              </Button>
            </div>
          </div>
        </div>

        {/* 게임 설명 */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-xl">게임 방법</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-muted-foreground">
              <li>• 화면에 표시된 빈칸을 채워 단어를 맞춰보세요.</li>
              <li>• 가상 키보드의 자음/모음을 클릭하여 글자를 추측합니다.</li>
              <li>• 틀린 추측을 {MAX_WRONG_GUESSES}번 하면 게임이 종료됩니다.</li>
              <li>• 모든 글자를 맞추면 승리합니다!</li>
              <li>• "새 게임 시작" 버튼으로 언제든 새로운 단어로 시작할 수 있습니다.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}