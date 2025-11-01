import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Gamepad2, X, Trophy } from "lucide-react";

type Game = {
  name: string;
  type: "small" | "large";
  path: string;
  thumbnail?: string; // optional thumbnail
};

const games: Game[] = [
  {
    name: "Dragon Jump",
    type: "small",
    path: "/games/dragon-jump/index.html",
    thumbnail: "/games/dragon-jump/thumb.gif",
  },
  {
    name: "Puzzle Master",
    type: "small",
    path: "/games/puzzle-master/index.html",
    thumbnail: "/games/puzzle-master/thumb.gif",
  },
  {
    name: "Mega Racer",
    type: "large",
    path: "/games/mega-racer/index.html",
    thumbnail: "/games/mega-racer/thumb.gif",
  },
];

export default function GameModal() {
  const [showList, setShowList] = useState(false);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  // Close modal on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedGame(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const openGame = (game: Game) => {
    if (game.type === "large") {
      window.open(game.path, "_blank");
    } else {
      setSelectedGame(game);
    }
  };

  const closeModal = () => setSelectedGame(null);

  const getHighScore = (name: string) => {
    return localStorage.getItem(`highscore-${name}`) || "0";
  };

  return (
    <>
      {/* Playground Button */}
      <Button
        size="lg"
        className="fixed bottom-6 left-6 h-14 shadow-lg hover:shadow-xl z-50 bg-accent hover:bg-accent/90 transition-all duration-300 hover:scale-105 gap-2"
        onClick={() => setShowList(true)}
      >
        <Gamepad2 className="h-5 w-5" />
        <span className="font-semibold">Playground</span>
      </Button>

      {/* Game List Modal */}
      {showList && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <Card className="w-full max-w-md p-6 m-4 bg-card border-border shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Gamepad2 className="h-6 w-6 text-primary" />
                Pick a Game
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowList(false)}
                className="hover:bg-destructive/10 hover:text-destructive"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <ul className="space-y-3">
              {games.map((game) => (
                <li key={game.name}>
                  <button
                    className="w-full flex items-center gap-3 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-all duration-200 hover:scale-[1.02] border border-border/50"
                    onClick={() => {
                      openGame(game);
                      setShowList(false);
                    }}
                  >
                    {game.thumbnail && (
                      <img
                        src={game.thumbnail}
                        alt={game.name}
                        className="w-16 h-9 rounded object-cover border border-border"
                      />
                    )}
                    <div className="flex-1 text-left">
                      <div className="font-semibold text-foreground">{game.name}</div>
                      {game.type === "large" && (
                        <div className="text-xs text-muted-foreground">Opens in new tab</div>
                      )}
                    </div>
                    {game.type === "small" && (
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Trophy className="h-4 w-4 text-primary" />
                        <span>{getHighScore(game.name)}</span>
                      </div>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}

      {/* Small Game Modal */}
      {selectedGame && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl bg-card border-border shadow-xl overflow-hidden">
            <div className="flex justify-between items-center p-4 bg-primary/10 border-b border-border">
              <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
                <Gamepad2 className="h-5 w-5 text-primary" />
                {selectedGame.name}
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={closeModal}
                className="hover:bg-destructive/10 hover:text-destructive"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="p-2">
              <iframe
                src={selectedGame.path}
                className="w-full h-[400px] rounded"
                title={selectedGame.name}
              />
            </div>
          </Card>
        </div>
      )}
    </>
  );
}
