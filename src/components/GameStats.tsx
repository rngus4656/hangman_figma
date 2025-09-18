import { Badge } from "./ui/badge";

interface GameStatsProps {
  wrongGuessCount: number;
  maxWrongGuesses: number;
  isGameWon: boolean;
  isGameLost: boolean;
  currentWord: string;
}

export function GameStats({ wrongGuessCount, maxWrongGuesses, isGameWon, isGameLost, currentWord }: GameStatsProps) {
  const getStatusBadge = () => {
    if (isGameWon) {
      return <Badge className="bg-green-500 text-white">승리! 🎉</Badge>;
    }
    if (isGameLost) {
      return <Badge className="bg-red-500 text-white">패배 😔</Badge>;
    }
    return <Badge variant="outline">게임 진행 중</Badge>;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-lg">
          틀린 횟수: <span className="text-red-500">{wrongGuessCount}</span> / {maxWrongGuesses}
        </div>
        {getStatusBadge()}
      </div>
      
      {isGameLost && (
        <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
          <p>정답은 <strong>"{currentWord}"</strong> 였습니다.</p>
        </div>
      )}
      
      {isGameWon && (
        <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
          <p>축하합니다! <strong>"{currentWord}"</strong>를 맞추셨습니다!</p>
        </div>
      )}
    </div>
  );
}