import { useState } from "react";
import MainContainerGame from "../../../../common-components/main-container-game/MainContainerGame";
import { useQuizGameAdminContext } from "../../../../quiz-game-context/QuizGameAdminContext";
import styles from "./SettingsSession.module.css";
import FullWindowLoading from "../../../../../../shared/components/full-window-loading/FullWindowLoading";

export default function SettingsSession() {
  const [loading, setLoading] = useState(false);

  const { currentGame, completeGame, startGame } = useQuizGameAdminContext();

  const clickCompleteHandler = async () => {
    setLoading(true);
    await completeGame();
    setLoading(false);
  };

  if (currentGame?.status === "opened" || currentGame?.status === "closed")
    return (
      <MainContainerGame title="Настройки" mainMarginTop={20}>
        <div className={styles.main}>
          <button className={styles.launch} onClick={startGame}>
            Начать
          </button>
          <button className={styles.complete} onClick={completeGame}>
            Завершить
          </button>
        </div>
      </MainContainerGame>
    );

  if (currentGame?.status === "launched")
    return (
      <MainContainerGame title="Настройки" mainMarginTop={20}>
        <button
          className={styles.complete_launched}
          onClick={clickCompleteHandler}
        >
          Завершить квиз
        </button>
        {loading && <FullWindowLoading />}
      </MainContainerGame>
    );
}
