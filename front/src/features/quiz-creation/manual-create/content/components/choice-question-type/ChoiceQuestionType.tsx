import ButtonType from "./components/ButtonType";
import styles from "./ChoiceQuestionType.module.css";

export default function ChoiceQuestionType() {
  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>Выберите тип вопроса</h3>

      <div className={styles.list}>
        <ButtonType title="Один ответ" questionType="buttons" />
        <ButtonType title="Несколько ответов" questionType="checkboxes" />
      </div>
    </div>
  );
}
