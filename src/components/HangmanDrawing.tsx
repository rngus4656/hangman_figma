interface HangmanDrawingProps {
  wrongGuessCount: number;
}

const HEAD = (
  <div className="w-12 h-12 rounded-full border-4 border-foreground absolute top-12 -right-6" />
);

const BODY = (
  <div className="w-1 h-24 bg-foreground absolute top-24 right-0" />
);

const LEFT_ARM = (
  <div className="w-12 h-1 bg-foreground absolute top-32 -right-12 rotate-[30deg] origin-bottom-right" />
);

const RIGHT_ARM = (
  <div className="w-12 h-1 bg-foreground absolute top-32 right-1 -rotate-[30deg] origin-bottom-left" />
);

const LEFT_LEG = (
  <div className="w-12 h-1 bg-foreground absolute top-44 -right-11 rotate-[60deg] origin-bottom-right" />
);

const RIGHT_LEG = (
  <div className="w-12 h-1 bg-foreground absolute top-44 right-0 -rotate-[60deg] origin-bottom-left" />
);

const BODY_PARTS = [HEAD, BODY, LEFT_ARM, RIGHT_ARM, LEFT_LEG, RIGHT_LEG];

export function HangmanDrawing({ wrongGuessCount }: HangmanDrawingProps) {
  return (
    <div className="relative">
      {/* 교수대 */}
      <div className="h-64 w-64 flex justify-center items-start">
        {/* 기둥 */}
        <div className="w-1 h-64 bg-foreground absolute left-4" />
        {/* 가로대 */}
        <div className="w-32 h-1 bg-foreground absolute top-0 left-4" />
        {/* 줄 */}
        <div className="w-1 h-12 bg-foreground absolute top-0 right-8" />
        
        {/* 행맨 그림 */}
        <div className="absolute top-0 right-8">
          {BODY_PARTS.slice(0, wrongGuessCount)}
        </div>
      </div>
    </div>
  );
}