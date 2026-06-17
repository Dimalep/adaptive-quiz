import { useQuizGamePlayerContext } from "../../../../../../quiz-game-context/QuizGamePlayerContext";
import styles from "./CompleteCard.module.css";

export default function CompleteCard() {
  const { finishGame } = useQuizGamePlayerContext();

  return (
    <div className={styles.main}>
      {/* <button onClick={openPrevQuestion}>To questions</button> */}
      <label>
        Вы ответили на все вопросы. Нажмите «Завершить», чтобы узнать результат.
      </label>
      <button onClick={finishGame}>Завершить</button>
    </div>
  );
}
