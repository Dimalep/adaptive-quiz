import { useState } from "react";
import ModalWindow from "../../../../../shared/components/modal-window/ModalWindow";
import styles from "./GoToManualCreation.module.css";
import { useAuthContext } from "../../../../../shared/components/AuthProvider";
import { useNavigate } from "react-router-dom";
import useQuizApi from "../../../../../core/api/quiz-creation-service/useQuizApi";
import FullWindowLoading from "../../../../../shared/components/full-window-loading/FullWindowLoading";
import CreateBigIco from "../../../../../shared/icons/CreateBigIco";

export default function GoToManualCreation() {
  const [loading, setLoading] = useState(false);

  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();

  const { currentUser } = useAuthContext();
  const { createNewQuiz } = useQuizApi();

  const clickStartHandler = async () => {
    const quizDraft = localStorage.getItem("quizDraft");

    if (quizDraft) {
      setIsOpen(true);
      return;
    }

    await clickNewHanlder();
  };

  // NEW
  const clickNewHanlder = async () => {
    setIsOpen(false);

    setLoading(true);
    let userId;
    if (!currentUser) {
      const userIdRow = localStorage.getItem("userId");
      if (!userIdRow) {
        console.log("User ID row is null");
        return;
      }
      userId = Number(JSON.parse(userIdRow));
    } else {
      userId = currentUser.id;
    }

    localStorage.removeItem("quizDraft");
    const quizId = await createNewQuiz(userId);

    const initialState = {
      quiz: {
        id: quizId,
        userId: userId,
        title: "",
        description: "",
        quantityQuestions: 0,
        questions: [],
      },
      currentQuestion: undefined,
      editorMode: "slide",
    };

    localStorage.setItem("quizDraft", JSON.stringify(initialState));
    setLoading(false);

    navigate(`/quiz/create`);
  };

  // PREV
  const clickPrevHandler = async () => {
    setIsOpen(false);

    const quizDraft = localStorage.getItem("quizDraft");

    if (!quizDraft) return;

    try {
      const quiz = JSON.parse(quizDraft);

      if (!quiz) return;

      navigate(`/quiz/create`);
    } catch (e) {
      console.error("Invalid quizDraft in localStorage", e);
    }
  };

  return (
    <>
      <div className={styles.main}>
        <section className={styles.icon}>
          <CreateBigIco />
        </section>

        <section className={styles.text}>
          <h1>Создай свой квиз</h1>

          <h3>
            Создай тест за пару минут. Добавляйте вопросы, настраивайте
            сложность и делитесь по коду комнаты.
          </h3>

          <section className={styles.stages}>
            <div>
              <label></label>
            </div>
          </section>

          <button className={styles.start_button} onClick={clickStartHandler}>
            Начать
          </button>
        </section>
      </div>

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
            <button className={styles.continue} onClick={clickPrevHandler}>
              Продолжить
            </button>
          </div>
        </div>
      </ModalWindow>

      {loading && <FullWindowLoading />}
    </>
  );
}
