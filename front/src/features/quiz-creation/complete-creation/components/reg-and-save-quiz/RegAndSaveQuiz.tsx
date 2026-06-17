import { useEffect, useState } from "react";
import styles from "./RegAndSaveQuiz.module.css";
import LoginForm from "../../../../authorization/components/login-form/LoginForm";
import RegForm from "../../../../authorization/components/reg-form/RegForm";
import AuthByEmailFrom from "../../../../authorization/components/auth-by-email/AuthByEmailFrom";
import { useAuthContext } from "../../../../../shared/components/AuthProvider";
import useQuizApi from "../../../../../core/api/quiz-creation-service/useQuizApi";
import type {
  CreateState,
  Quiz,
} from "../../../manual-create/create-context/reducer";
import type { GenerateState } from "../../../ai-create/QuizReducer";

interface Props {
  setIsOpen: (value: boolean) => void;
  state: CreateState | GenerateState;
}

export default function RegAndSaveQuiz({ setIsOpen, state }: Props) {
  const [mode, setMode] = useState<"reg" | "log" | "email">("log");
  const { authResponse, currentUser, clearAuthResponse } = useAuthContext();
  const { updateQuiz } = useQuizApi();

  useEffect(() => {
    if (!authResponse) {
      return;
    }

    async function save(value: { quiz: Quiz; userId: number }) {
      const quiz = await updateQuiz(value);
      if (!quiz) {
        console.log("Что то пошло нет. Квиз не сохранился");
        return;
      }
    }

    if (authResponse.isSuccess) {
      console.log("Success auth");
      if (currentUser) {
        const updating = {
          quiz: state.quiz,
          userId: currentUser.id,
        };

        save(updating);

        clearAuthResponse();
      }

      return;
    }
    console.log("Bad auth");
  }, [authResponse]);

  return (
    <div className={styles.overlay}>
      <div className={styles.main}>
        <div className={styles.title}>
          <h3>Вход в систему</h3>
          <h3 onClick={() => setIsOpen(false)}>x</h3>
        </div>

        <div className={styles.content}>
          <div className={styles.select_mode}>
            <button
              className={
                mode === "log" || mode === "reg"
                  ? styles.select_active
                  : styles.select_inactive
              }
              onClick={() => setMode("log")}
            >
              По логину
            </button>

            <button
              className={
                mode === "email" ? styles.select_active : styles.select_inactive
              }
              onClick={() => setMode("email")}
            >
              По почте
            </button>
          </div>

          {mode === "log" ? (
            <div>
              <LoginForm />
              <label onClick={() => setMode("reg")}>Нет аккаунт</label>
            </div>
          ) : mode === "reg" ? (
            <div>
              <RegForm />
              <label onClick={() => setMode("log")}>Есть аккаунт</label>
            </div>
          ) : (
            <AuthByEmailFrom />
          )}
        </div>
      </div>
    </div>
  );
}
