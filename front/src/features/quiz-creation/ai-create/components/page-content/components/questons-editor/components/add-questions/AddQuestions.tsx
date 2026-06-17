import { useState } from "react";
import { useAiContext } from "../../../../../../AiContext";
import styles from "./AddQuestions.module.css";

interface Props {
  onClose: () => void;
  setLoadingAddQuestion: (value: boolean) => void;
}

export default function AddQuestions({
  onClose,
  setLoadingAddQuestion,
}: Props) {
  const [complexity, setComplexity] = useState<number>(1);
  const [quantityQuestions, setQuantityQuestion] = useState<number>(1);

  const { generateQuestionsHandler } = useAiContext();

  const generateClickHandler = async () => {
    onClose();
    setLoadingAddQuestion(true);
    await generateQuestionsHandler(complexity, quantityQuestions);
    setLoadingAddQuestion(false);
  };

  return (
    <div className={styles.main}>
      <section className={styles.title}>
        <h3>Добавить вопросы</h3>
        <button onClick={onClose}>✕</button>
      </section>

      <section className={styles.sec}>
        <label className={styles.tvar}>Сложность</label>
        <div
          className={`
              ${styles.complexity}
              ${complexity === 1 ? styles.select_border_easy : complexity === 2 ? styles.select_border_middle : styles.select_border_hard}
            `}
        >
          <button
            className={`${styles.complexity_btn} ${complexity === 1 ? styles.selected_easy : ""}`}
            onClick={() => setComplexity(1)}
          >
            Легкая
          </button>

          <button
            className={`${styles.complexity_btn} ${complexity === 2 ? styles.selected_middle : ""}`}
            onClick={() => setComplexity(2)}
          >
            Средняя
          </button>

          <button
            className={`${styles.complexity_btn} ${complexity === 3 ? styles.selected_hard : ""}`}
            onClick={() => setComplexity(3)}
          >
            Сложная
          </button>
        </div>
      </section>

      <section className={styles.sec}>
        <label className={styles.tvar}>Количество вопросов</label>
        <select onChange={(e) => setQuantityQuestion(Number(e.target.value))}>
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={5}>5</option>
        </select>
      </section>

      <button className={styles.generate_btn} onClick={generateClickHandler}>
        Сгенерировать вопросы
      </button>
    </div>
  );
}
