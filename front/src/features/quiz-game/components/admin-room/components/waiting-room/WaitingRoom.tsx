import { useQuizGameAdminContext } from "../../../../quiz-game-context/QuizGameAdminContext";
import PlayersList from "./components/players-list/PlayersList";
import styles from "./WaitingRoom.module.css";
import MainContainerGame from "../../../../common-components/main-container-game/MainContainerGame";
import AccessToGame from "./components/access-to-game/AccessToGame";

export default function WaitingRoom() {
  const { infoAbouQuiz, currentGame } = useQuizGameAdminContext();

  if (!currentGame) return null;

  return (
    <div className={styles.main}>
      {/* description */}
      <MainContainerGame title="Описание" mainMarginBottom={0}>
        <div className={styles.description_div}>
          <div className={styles.title_qq}>
            <div className={styles.description}>
              <span>Название</span>
              <label>{infoAbouQuiz?.title}</label>
            </div>
            <div className={styles.description}>
              <span>Количество вопросв</span>
              <label>{infoAbouQuiz?.quantityQuestions}</label>
            </div>
          </div>

          <div className={styles.description}>
            <span>Описание</span>
            <label>{infoAbouQuiz?.description}</label>
          </div>
        </div>

        <AccessToGame sessionKey={currentGame.key} />
      </MainContainerGame>

      <PlayersList />
    </div>
  );
}
