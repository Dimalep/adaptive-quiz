import { useState } from "react";
import ModalWindow from "../../../../../shared/components/modal-window/ModalWindow";
import { useAuthContext } from "../../../../../shared/components/AuthProvider";
import { useNavigate } from "react-router-dom";
import useQuizApi from "../../../../../core/api/quiz-creation-service/useQuizApi";
import styles from "./GoToGenerate.module.css";
import FullWindowLoading from "../../../../../shared/components/full-window-loading/FullWindowLoading";
import GenerateBigIco from "../../../../../shared/icons/GenerateBigIco";

export default function GoToGenerate() {
  const [loading, setLoading] = useState(false);

  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();

  const { currentUser } = useAuthContext();
  const { createNewQuiz } = useQuizApi();

  const clickStartHandler = async () => {
    const quizDraftAi = localStorage.getItem("quizDraftAi");

    if (quizDraftAi) {
      setIsOpen(true);
      return;
    }

    await clickNewHanlder();
  };

  // NEW
  const clickNewHanlder = async () => {
    setLoading(true);
    let userId;
    if (!currentUser) {
      const userIdRow = localStorage.getItem("userId");
      if (!userIdRow) {
        console.log("Не получилоьс достать userId из localStorage");
        return;
      }
      userId = Number(JSON.parse(userIdRow));
    } else {
      userId = currentUser.id;
    }

    localStorage.removeItem("quizDraftAi");
    const quizId = await createNewQuiz(userId);

    if (!quizId) {
      console.log("Error create new empty quiz");
      return;
    }

    const initialQuizState = {
      currentQuestion: undefined,
      thema: "",
      quiz: {
        id: quizId,
        userId: userId,
        title: "",
        description: "",
        quantityQuestions: 0,
        questions: [],
      },
      loading: false,
      error: null,
    };

    localStorage.setItem("quizDraftAi", JSON.stringify(initialQuizState));
    setLoading(false);

    navigate(`/quiz/generate`);
  };

  // PREV
  const clickPrevHanlder = async () => {
    navigate(`/quiz/generate`);
  };

  return (
    <>
      <div className={styles.main}>
        <section className={styles.icon}>
          <GenerateBigIco />
        </section>

        <section className={styles.text}>
          <h1>Сгенерируй квиз</h1>

          <h3>
            AI создаст тест на основе темы или текста. Экономьте время и
            получайте готовый результат.
          </h3>

          <button className={styles.start_button} onClick={clickStartHandler}>
            Начать
          </button>
        </section>
      </div>

      {/* MODAL WINDOW */}
      <ModalWindow
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
        }}
      >
        <div className={styles.modal_window}>
          <div className={styles.title}>
            <h2>У вас есть черновик квиза</h2>
            <button onClick={() => setIsOpen(false)}>✕</button>
          </div>
          <p>Хотите продолжить его или удалить и начать новый?</p>

          <div className={styles.modal_window_btns}>
            <button className={styles.new} onClick={clickNewHanlder}>
              Начать новый
            </button>
            <button className={styles.continue} onClick={clickPrevHanlder}>
              Продолжить
            </button>
          </div>
        </div>
      </ModalWindow>

      {loading && <FullWindowLoading />}
    </>
  );
}
