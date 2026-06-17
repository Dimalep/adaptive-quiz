import AutoTextarea from "../../../../../../../../../shared/components/auto-textarea/AutoTextarea";
import styles from "./CurrentQuestionEditor.module.css";
import { useAiContext } from "../../../../../../AiContext";
import ComplexitySelection from "../complexity-selection/ComplexitySelection";

interface Props {
  onClose: () => void;
}

export default function CurrentQuestionEditor({ onClose }: Props) {
  const { state, dispatch } = useAiContext();

  if (!state.currentQuestion) return null;

  const clickDeleteHandler = async () => {
    const result = confirm("Удалить вопрос?");

    if (result) {
      dispatch({ type: "DELETE_CURRENT_QUESTION" });
      onClose();
    }
  };

  return (
    <div className={styles.main}>
      <section className={styles.sec}>
        <h3 className={styles.title}>Редактируемый вопрос</h3>
        <button onClick={onClose}>✕</button>
      </section>

      <div className={styles.question_text}>
        <AutoTextarea
          title="Вопрос"
          value={state.currentQuestion.text}
          setValue={(value) =>
            dispatch({
              type: "SET_CURRENT_QUESTION_TEXT",
              payload: value,
            })
          }
        />
      </div>

      <ComplexitySelection />

      <div className={styles.quantity_answers_selection}>
        <label className={styles.answers_title}>Количество ответов</label>
        <div style={{ display: "flex", flexDirection: "row" }}>
          <button
            className={
              state.currentQuestion.type === "buttons"
                ? styles.quantity_answers_selection_select
                : styles.quantity_answers_selection_not_select
            }
            onClick={() =>
              dispatch({
                type: "SET_QUANTITY_ANSWERS",
                payload: "buttons",
              })
            }
          >
            Один
          </button>
          <button
            className={
              state.currentQuestion.type === "checkboxes"
                ? styles.quantity_answers_selection_select
                : styles.quantity_answers_selection_not_select
            }
            onClick={() =>
              dispatch({
                type: "SET_QUANTITY_ANSWERS",
                payload: "checkboxes",
              })
            }
          >
            Несколько
          </button>
        </div>
      </div>

      <div className={styles.answers_block}>
        <label className={styles.answers_title}>Ответы:</label>
        <div className={styles.answers}>
          {state.currentQuestion.answers.map((el) => (
            <div className={styles.answer}>
              <AutoTextarea
                key={el.id}
                value={el.text}
                setValue={(e) =>
                  dispatch({
                    type: "SET_ANSWER_TEXT",
                    payload: { answerId: el.id, answerText: e },
                  })
                }
              />
              {el.isCorrect ? (
                <label
                  className={styles.correct}
                  onClick={() =>
                    dispatch({
                      type: "SET_CORRECT_ANSWER",
                      payload: { isCorrect: false, answerId: el.id },
                    })
                  }
                >
                  ✓
                </label>
              ) : (
                <label
                  className={styles.correct}
                  onClick={() =>
                    dispatch({
                      type: "SET_CORRECT_ANSWER",
                      payload: { isCorrect: true, answerId: el.id },
                    })
                  }
                >
                  -
                </label>
              )}
            </div>
          ))}
        </div>
      </div>

      <section className={styles.btns}>
        <button className={styles.apply_btn} onClick={onClose}>
          Применить
        </button>

        <button className={styles.delete_btn} onClick={clickDeleteHandler}>
          Удалить вопрос
        </button>
      </section>
    </div>
  );
}
