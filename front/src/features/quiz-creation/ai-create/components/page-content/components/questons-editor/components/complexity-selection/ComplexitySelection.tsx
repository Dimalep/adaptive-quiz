import { useEffect, useState } from "react";
import styles from "./ComplexitySelection.module.css";
import { useAiContext } from "../../../../../../AiContext";

export default function ComplexitySelection() {
  const { dispatch, state } = useAiContext();

  const [complexity, setComplexity] = useState<number>();

  useEffect(() => {
    if (!state.currentQuestion) return;
    setComplexity(state.currentQuestion.complexity);
  }, [state.currentQuestion?.complexity]);

  return (
    <div className={styles.complexity_block}>
      <label>Сложность</label>
      <div
        className={`
          ${styles.complexity} 
          ${complexity === 1 ? styles.select_border_easy : complexity === 2 ? styles.select_border_middle : styles.select_border_hard}
        `}
      >
        <button
          className={`${styles.complexity_btn} ${complexity === 1 ? styles.selected_easy : ""}`}
          onClick={() =>
            dispatch({ type: "SET_QUESTION_COMPLEXITY", payload: 1 })
          }
        >
          Легкая
        </button>
        <button
          className={`${styles.complexity_btn} ${complexity === 2 ? styles.selected_middle : ""}`}
          onClick={() =>
            dispatch({ type: "SET_QUESTION_COMPLEXITY", payload: 2 })
          }
        >
          Средняя
        </button>
        <button
          className={`${styles.complexity_btn} ${complexity === 3 ? styles.selected_hard : ""}`}
          onClick={() =>
            dispatch({ type: "SET_QUESTION_COMPLEXITY", payload: 3 })
          }
        >
          Сложная
        </button>
      </div>
    </div>
  );
}
