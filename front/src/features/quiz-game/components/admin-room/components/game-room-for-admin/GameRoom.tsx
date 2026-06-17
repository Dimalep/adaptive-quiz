import MainContainerGame from "../../../../common-components/main-container-game/MainContainerGame";
import PlayerResults from "../../../../common-components/player-results/PlayerResults";
import { useQuizGameAdminContext } from "../../../../quiz-game-context/QuizGameAdminContext";
import styles from "./GameRoom.module.css";

export default function GameRoom() {
  const { progresses } = useQuizGameAdminContext();

  return (
    <div className={styles.main}>
      <MainContainerGame title="Текущие результаты">
        <PlayerResults
          progresses={progresses}
          isSearch={true}
          isStatus={true}
        />
      </MainContainerGame>
    </div>
  );
}
