import type { Quiz } from "../../manual-create/create-context/reducer";
import styles from "./QuizView.module.css";

interface Props {
  quiz: Quiz | undefined;
}

export default function QuizView({ quiz }: Props) {
  return (
    <div className={styles.main}>
      <h2>Просмотр вопросов</h2>
      <div className={styles.questions_container}>
        {quiz?.questions.map((question) => (
          <div className={styles.question_card} key={question.id}>
            <div className={styles.quesiton_title}>
              <label className={styles.secondary_text}>Вопрос:</label>
              <h3>{question.text}</h3>
            </div>

            <div className={styles.answer_list}>
              <label className={styles.secondary_text}>Ответы:</label>
              {question.answers.map((answer) => (
                <div
                  key={answer.index}
                  className={`${styles.answer_item} ${answer.isCorrect ? styles.correct : ""}`}
                >
                  <label>{answer.index}.</label>
                  <label>{answer.text || "<Пустой ответ>"}</label>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
