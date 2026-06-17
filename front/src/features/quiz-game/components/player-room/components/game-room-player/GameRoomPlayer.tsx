import styles from "./GameRoomPlayer.module.css";
import { useEffect } from "react";
import { useQuizGamePlayerContext } from "../../../../quiz-game-context/QuizGamePlayerContext";
import QuestionCard from "./components/QuestionCard";

export default function GameRoomPlayer() {
  const { leaveCount } = useQuizGamePlayerContext();

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        (async () => await leaveCount())();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div className={styles.main}>
      <QuestionCard />
    </div>
  );
}
