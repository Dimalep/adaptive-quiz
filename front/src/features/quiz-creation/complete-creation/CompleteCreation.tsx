import { useNavigate } from "react-router-dom";
import styles from "./CompleteCreation.module.css";
import CompleteSettings from "./components/CompleteSettings";
import QuizView from "./components/QuizView";
import useQuiz from "./hooks/useQuiz";
import { useAuthContext } from "../../../shared/components/AuthProvider";
import { useState } from "react";
import RegAndSaveQuiz from "./components/reg-and-save-quiz/RegAndSaveQuiz";
import useQuizApi from "../../../core/api/quiz-creation-service/useQuizApi";
import type { CreateState } from "../manual-create/create-context/reducer";
import FullWindowLoading from "../../../shared/components/full-window-loading/FullWindowLoading";
import type { GenerateState } from "../ai-create/QuizReducer";

interface Props {
  state: CreateState | GenerateState;
}

export default function CompleteCreation({ state }: Props) {
  const [loading, setLoading] = useState(false);

  const [isOpen, setIsOpen] = useState(false);

  const { newGame } = useQuiz();
  const { updateQuiz } = useQuizApi();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthContext();

  const startQuizSessionHandler = async () => {
    setLoading(true);
    if (!isAuthenticated) {
      //#region SAVE WITH ANON USER
      const anonUserIdRow = localStorage.getItem("userId");
      if (!anonUserIdRow) return;
      const userId = Number(JSON.parse(anonUserIdRow));
      const quiz = await updateQuiz({ quiz: state.quiz, userId: userId });
      if (!quiz) {
        console.log("Не удалось сохранить квиз");
        return;
      }
      //#endregion
    }

    await newGame(state.quiz.id);
    setLoading(false);
  };

  return (
    <div className={styles.main}>
      {/*  */}
      <div className={styles.title}>
        <div className={styles.success_message}>
          {isAuthenticated ? (
            <div className={styles.message}>
              <p>
                Квиз создан. Вы можете найти его в своём{" "}
                <span
                  className={styles.link_to_profile}
                  onClick={() => navigate("/profile")}
                >
                  профиле
                </span>
              </p>
            </div>
          ) : (
            <p>
              Квиз создан. Чтобы сохранить его и использовать позже,
              <span
                className={styles.reg_for_save_quiz}
                onClick={() => setIsOpen(true)}
              >
                {" "}
                зарегистрируйтесь.
              </span>
            </p>
          )}
        </div>

        <div>
          <button
            className={styles.start_btn}
            onClick={startQuizSessionHandler}
          >
            Запустить
          </button>
        </div>
      </div>

      <CompleteSettings quiz={state.quiz} />

      <QuizView quiz={state.quiz} />

      {!isAuthenticated && isOpen && (
        <RegAndSaveQuiz setIsOpen={setIsOpen} state={state} />
      )}

      {loading && <FullWindowLoading />}
    </div>
  );
}
