import type { Player } from "../../../../../../../../../core/api/quiz-game-service/usePlayer";
import { useQuizGamePlayerContext } from "../../../../../../../quiz-game-context/QuizGamePlayerContext";
import styles from "./PlayerItem.module.css";

export interface Props {
  player: Player;
}

export default function PlayerItem({ player }: Props) {
  const { currentPlayer } = useQuizGamePlayerContext();

  const isMe = currentPlayer?.id === player.id;

  const [from, to] = getColor(player.nickname);

  function getColor(name: string) {
    const colors = [
      ["#22c55e", "#15803d"],
      ["#3b82f6", "#1e3a8a"],
      ["#f59e0b", "#b45309"],
      ["#ef4444", "#991b1b"],
      ["#8b5cf6", "#5b21b6"],
    ];

    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash += name.charCodeAt(i);
    }

    return colors[hash % colors.length];
  }

  return (
    <div className={`${styles.main} ${isMe ? styles.me : ""}`}>
      <div className={styles.right}>
        <div
          className={styles.ico}
          style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
        >
          <label>{player.nickname[0]}</label>
        </div>
        <label>{player.nickname}</label>
      </div>
      {isMe && <label className={styles.i}>Я</label>}
    </div>
  );
}
