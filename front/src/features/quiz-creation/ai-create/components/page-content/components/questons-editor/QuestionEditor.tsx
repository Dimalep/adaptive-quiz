import { useState } from "react";
import { useAiContext } from "../../../../AiContext";
import QuestionBlock from "./components/question-block/QuestionBlock";
import QuizDescription from "./components/quiz-description/QuizDescription";
import ThemaBlock from "./components/thema-block/ThemaBlock";
import styles from "./QuestionEditor.module.css";
import ModalWindow from "./components/modal-window/ModalWindow";
import AddQuestions from "./components/add-questions/AddQuestions";

export default function QuestionEditor() {
  const [loadingAddQuestion, setLoadingAddQuestion] = useState(false);
  const [isAddQuestion, setIsAddQuistion] = useState(false);
  const [selectedObject, setSelectedObject] = useState<
    "description" | "questoin" | "thema" | null
  >(null);

  const { state, completeCreationHandler } = useAiContext();

  const questions = state.quiz.questions;

  if (state.loading)
    return (
      <div className={styles.loading_screen}>
        <div className={styles.loading_card}>
          <div className={styles.spinner}></div>

          <h2>Генерация квиза</h2>

          <p>Создаём вопросы и описание...</p>

          <div className={styles.skeleton_group}>
            <div className={styles.skeleton}></div>
            <div className={styles.skeleton}></div>
            <div className={styles.skeleton}></div>
          </div>
        </div>
      </div>
    );

  if (!state.loading)
    return (
      <div className={styles.main}>
        <button
          className={styles.complete_btn}
          onClick={completeCreationHandler}
        >
          Завершить
        </button>

        <section
          className={styles.thema}
          onClick={() => setSelectedObject("thema")}
        >
          <h2>Описание</h2>
          <ThemaBlock />
        </section>

        <section
          className={styles.description}
          onClick={() => setSelectedObject("description")}
        >
          <QuizDescription />
        </section>

        <section
          className={styles.questions}
          onClick={() => setSelectedObject("questoin")}
        >
          <h2>Вопросы</h2>
          {questions.map((el) => (
            <QuestionBlock key={el.id} question={el} />
          ))}
          {loadingAddQuestion ? (
            <label className={styles.loading}>Генерация вопросов</label>
          ) : (
            <button
              className={styles.add_btn}
              onClick={() => setIsAddQuistion(true)}
            >
              + Добавить
            </button>
          )}

          {isAddQuestion && (
            <div className={styles.add_question_mw}>
              <AddQuestions
                onClose={() => setIsAddQuistion(false)}
                setLoadingAddQuestion={setLoadingAddQuestion}
              />
            </div>
          )}
        </section>

        <ModalWindow selectedObject={selectedObject}></ModalWindow>
      </div>
    );
}
