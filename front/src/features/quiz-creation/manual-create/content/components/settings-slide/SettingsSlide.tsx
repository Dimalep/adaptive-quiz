import { useState } from "react";
import { useCreateContext } from "../../../create-context/CreateProvider";
import styles from "./SettingsSlide.module.css";
import ShortTextBox from "../../../../common/input/ShortTextBox";
import LongTextBox from "../../../../common/input/LongTextBox";

export default function SettingsSlide() {
  const { state, dispatch, completeCreation } = useCreateContext();

  const [title, setTitle] = useState(state.quiz.title);
  const [description, setDescription] = useState(state.quiz.description);

  return (
    <div className={styles.main}>
      <div className={styles.title}>
        <h1>Настройки</h1>
        <button
          className={styles.next}
          onClick={() => dispatch({ type: "OPEN_NEXT_QUESTION" })}
        >
          Перейти к вопросам
        </button>
      </div>

      <div className={styles.details}>
        <div>
          <span>Количество вопросов: </span>
          <label>{state.quiz.questions.length}</label>
        </div>
      </div>

      <div className={styles.inputForm}>
        <ShortTextBox
          placeholder="Введите название квиза..."
          value={title}
          setValue={setTitle}
          onBlur={() =>
            dispatch({
              type: "UPDATE_QUIZ",
              payload: { data: { title } },
            })
          }
          title="Нзвание"
        />

        <LongTextBox
          placeholder="Ввдите описание квиза"
          value={description}
          setValue={setDescription}
          onBlur={() =>
            dispatch({
              type: "UPDATE_QUIZ",
              payload: { data: { description } },
            })
          }
          title="Описание"
        />
      </div>

      <button
        className={styles.complete_btn}
        onClick={() => completeCreation()}
      >
        Завершить создание
      </button>
    </div>
  );
}
