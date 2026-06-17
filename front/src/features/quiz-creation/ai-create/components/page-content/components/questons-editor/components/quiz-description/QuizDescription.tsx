import { useAiContext } from "../../../../../../AiContext";
import styles from "./QuizDescription.module.css";

export default function QuizDescription() {
  const { state, dispatch, setIsOpenMW } = useAiContext();

  return (
    <div
      className={styles.main}
      onClick={() => dispatch({ type: "SET_CURRENT_QUESTION_AS_NULL" })}
    >
      <div className={styles.content}>
        <section className={styles.sect}>
          <label className={styles.title}>Название</label>
          <label className={styles.text}>{state.quiz.title || "Пусто"}</label>
        </section>

        <section className={styles.sect}>
          <label className={styles.title}>Описание:</label>
          <label className={styles.text}>{state.quiz?.description ?? ""}</label>
        </section>
      </div>

      <button onClick={() => setIsOpenMW(true)}>Изменить</button>
    </div>
  );
}
