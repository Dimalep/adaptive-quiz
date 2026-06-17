import { useState, useEffect } from "react";
import styles from "./QuizDescriptionEditor.module.css";
import { useAiContext } from "../../../../../../AiContext";
import AutoTextarea from "../../../../../../../../../shared/components/auto-textarea/AutoTextarea";

interface Props {
  onClose: () => void;
}

export default function QuizDescriptionEditor({ onClose }: Props) {
  const { dispatch, state } = useAiContext();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // синхронизация с global state
  useEffect(() => {
    setTitle(state.quiz.title || "");
    setDescription(state.quiz.description || "");
  }, [state.quiz.title, state.quiz.description]);

  return (
    <div className={styles.main}>
      <section className={styles.sec}>
        <h3>Редактирование</h3>
        <button onClick={onClose}>✕</button>
      </section>

      <AutoTextarea
        title="Название"
        value={title}
        setValue={setTitle}
        onBlur={() =>
          dispatch({ type: "SET_QUIZ_TITLE", payload: title.trim() })
        }
      />

      <AutoTextarea
        title="Описание"
        value={description}
        setValue={setDescription}
        onBlur={() =>
          dispatch({
            type: "SET_QUIZ_DESCRIPTION",
            payload: description.trim(),
          })
        }
      />

      <button onClick={onClose}>Применить</button>
    </div>
  );
}
