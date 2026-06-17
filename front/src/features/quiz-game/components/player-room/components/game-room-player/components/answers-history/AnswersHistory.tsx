import { useQuizGamePlayerContext } from "../../../../../../quiz-game-context/QuizGamePlayerContext";
import styles from "./AnswersHistory.module.css";

interface Props {
  onClose: () => void;
}

export default function AnswersHistory({ onClose }: Props) {
  const { answersHistory, selectCurrentQuestion } = useQuizGamePlayerContext();

  console.log(answersHistory);

  return (
    <div className={styles.overlay}>
      <div className={styles.main}>
        <div className={styles.header}>
          <h3 className={styles.title}>История ответов</h3>

          <button className={styles.close} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles.content} data-lenis-prevent>
          {answersHistory.map((el) => (
            <div
              className={styles.item}
              onClick={() => selectCurrentQuestion(el.questionId)}
            >
              <label className={styles.question}>{el.text}</label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
