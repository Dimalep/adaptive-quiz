import { useEffect } from "react";
import PlayerRoom from "./components/player-room/PlayerRoom";
import QuizGamePlayerContext from "./quiz-game-context/QuizGamePlayerContext";

export default function QuizGamePlayer() {
  useEffect(() => {
    const root = document.getElementById("root");

    root?.classList.remove(
      "home-page",
      "auth-page",
      "profile-page",
      "create-page",
      "game-page",
    );

    root?.classList.add("game-page");
  }, []);

  return (
    <QuizGamePlayerContext>
      <PlayerRoom />
    </QuizGamePlayerContext>
  );
}
