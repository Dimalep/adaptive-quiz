import styles from "./WaitingRoom.module.css";
import PlayersList from "./components/player-list/PlayersList";
import { useQuizGamePlayerContext } from "../../../../quiz-game-context/QuizGamePlayerContext";
import Settings from "./components/settings/Settings";
import MainContainerGame from "../../../../common-components/main-container-game/MainContainerGame";
import AccessToGame from "../../../admin-room/components/waiting-room/components/access-to-game/AccessToGame";

export default function WaitingRoom() {
  const { currentGame, infoAboutQuiz } = useQuizGamePlayerContext();

  if (!currentGame) return null;

  return (
    <div className={styles.main}>
      <Settings />

      {/* description */}
      <MainContainerGame title="Описание" mainMarginBottom={0}>
        <div className={styles.description_div}>
          <div className={styles.description}>
            <span>Название</span>
            <label>{infoAboutQuiz?.title}</label>
          </div>

          <div className={styles.description}>
            <span>Описание</span>
            <label>{infoAboutQuiz?.description}</label>
          </div>
        </div>

        <AccessToGame sessionKey={currentGame?.key} />
      </MainContainerGame>

      <PlayersList />
    </div>
  );
}
