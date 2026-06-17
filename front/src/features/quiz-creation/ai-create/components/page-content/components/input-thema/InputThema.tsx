import { useState } from "react";
import styles from "./InputThema.module.css";
import { useAiContext } from "../../../../AiContext";
import FullWindowLoading from "../../../../../../../shared/components/full-window-loading/FullWindowLoading";

export default function InputThema() {
  const { generateByThemaHandler, dispatch, state } = useAiContext();

  const [inputThema, setInputThema] = useState("");

  const submitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (inputThema === "") {
      alert("Вы не ввели тему");
      return;
    }

    if (/^\d+$/.test(inputThema.trim())) {
      alert("Тема не может состоять только из цифр");
      return;
    }

    dispatch({ type: "SET_THEMA", payload: inputThema });

    await generateByThemaHandler(inputThema);
  };

  return (
    <>
      <div className={styles.main}>
        <section className={styles.header}>
          <h1>Создай квиз за несколько секунд</h1>
          <p>
            Введи тему, а мы автоматически подготовим вопросы для твоего квиза
          </p>
        </section>

        <form className={styles.form} onSubmit={submitHandler}>
          <input
            type="text"
            placeholder="Например: Космос, История, JavaScript..."
            value={inputThema}
            onChange={(e) => setInputThema(e.target.value)}
          />

          <button type="submit">Сгенерировать квиз</button>
        </form>
      </div>
      {state.loading && <FullWindowLoading />}
    </>
  );
}
