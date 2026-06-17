import MainContainerGame from "../../common-components/main-container-game/MainContainerGame";
import PlayerResults from "../../common-components/player-results/PlayerResults";
import styles from "./GameResults.module.css";
import useGameResults from "./useGameResults";

export default function GameResults() {
  const { progresses, goToMain, currentGame, infoAboutQuiz } = useGameResults();

  function formatDuration(ms: number) {
    const minutes = Math.max(1, Math.floor(ms / 60000));
    return `${minutes} мин.`;
  }

  // RESULT
  const avgResultPrecent = progresses?.length
    ? Math.round(
        progresses.reduce((acc, p) => {
          if (!p.quantityAnsweredQuestions) return acc; // защита

          return (
            acc + (p.quantityCorrectAnswers / p.quantityAnsweredQuestions) * 100
          );
        }, 0) / progresses.length,
      )
    : 0;

  // LAUNCH DATE
  const formattedLaunchDate = !currentGame
    ? "-"
    : new Date(currentGame.createAt).toLocaleString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

  // COMPLETE DATE
  const formattedCompleteDate = !currentGame
    ? "-"
    : new Date(currentGame.completeAt).toLocaleString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

  const time =
    currentGame?.createAt && currentGame?.completeAt
      ? new Date(currentGame.completeAt).getTime() -
        new Date(currentGame.createAt).getTime()
      : null;

  return (
    <div className={styles.main}>
      <div className={styles.content}>
        <div className={styles.message_div}>
          <label>
            Квиз завершён. Результаты игроков готовы.{" "}
            <span className={styles.link} onClick={goToMain}>
              На главную
            </span>
          </label>
        </div>

        <MainContainerGame title="Информация о квизе" mainMarginTop={20}>
          {/* d */}
          <div className={styles.description_div}>
            <div className={styles.description}>
              <span>Название квиза:</span>
              <label>{infoAboutQuiz?.title}</label>
            </div>
            <div className={styles.description}>
              <span>Описание квиза:</span>
              <label>{infoAboutQuiz?.description}</label>
            </div>
          </div>
          {/* d */}
          <div className={styles.description_div}>
            <div className={styles.date}>
              <div className={styles.description}>
                <span>Начало:</span>
                <label>{formattedLaunchDate}</label>
              </div>
              <div className={styles.description}>
                <span>Завершение:</span>
                <label>{formattedCompleteDate}</label>
              </div>
              <div className={styles.description}>
                <span>Время прохождения:</span>
                <label>{!time ? "-" : formatDuration(time)}</label>
              </div>
            </div>
          </div>
          {/* s */}
          <div className={styles.description_div}>
            <div className={styles.quantity_avg}>
              <div className={styles.description}>
                <span>Количество игроков: </span>
                <label>{progresses?.length}</label>
              </div>
              <div className={styles.description}>
                <span>Средний результат: </span>
                <label>{avgResultPrecent}%</label>
              </div>
            </div>
          </div>
        </MainContainerGame>

        <MainContainerGame title="Список результатов">
          <PlayerResults progresses={progresses} />
        </MainContainerGame>
      </div>
    </div>
  );
}
