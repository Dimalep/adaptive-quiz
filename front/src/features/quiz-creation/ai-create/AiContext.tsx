import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";
import useAiGenerator from "../../../core/api/quiz-creation-service/useAiGenerator";
import { useAuthContext } from "../../../shared/components/AuthProvider";
import useQuizApi from "../../../core/api/quiz-creation-service/useQuizApi";
import type { GenerateState } from "./QuizReducer";
import quizReducer from "./QuizReducer";

interface ContextType {
  isOpenMW: boolean;
  stage: "complete" | "creating";
  state: GenerateState;
  dispatch: React.Dispatch<any>;

  generateByThemaHandler: (inputThema: string) => void;
  generateQuestionsHandler: (
    complexity: number,
    quantityQuestions: number,
  ) => void;

  completeCreationHandler: () => void;
  setIsOpenMW: (value: boolean) => void;
}

const Context = createContext<ContextType | undefined>(undefined);

export const initialQuizState: GenerateState = {
  currentQuestion: undefined,
  thema: "",
  quiz: {
    id: 0,
    userId: 0,
    title: "",
    description: "",
    quantityQuestions: 0,
    questions: [],
  },
  loading: false,
  error: null,
};

export default function AiContext({ children }: { children: React.ReactNode }) {
  // LOAD QUIZ FROM LOCALSTORAGE
  function loadFromLocalStorage(): GenerateState | null {
    const data = localStorage.getItem("quizDraftAi");

    if (!data) return null;

    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  }

  // DATA
  const [isOpenMW, setIsOpenMW] = useState(false);

  const [state, dispatch] = useReducer(
    quizReducer,
    undefined,
    () => loadFromLocalStorage() ?? initialQuizState,
  );

  const { isAuthenticated, currentUser } = useAuthContext();
  const { updateQuiz } = useQuizApi();
  const { generateByThema, generateAdditionalQuestions } = useAiGenerator();
  const [stage, setStage] = useState<"complete" | "creating">("creating");

  // AUTOSAVE
  useEffect(() => {
    localStorage.setItem("quizDraftAi", JSON.stringify(state));
  }, [state.quiz]);

  // COMPLETE CREATION
  async function completeCreationHandler() {
    if (isAuthenticated) {
      if (!currentUser) return;

      const req = {
        quiz: state.quiz,
        userId: currentUser.id,
      };

      await updateQuiz(req);
    }

    setStage("complete");
  }

  // GENERATE ADDINTIONAL QUESTIONS HANDLER
  async function generateQuestionsHandler(
    complexity: number,
    quantityQuestions: number,
  ) {
    const existsQuestions = state.quiz.questions.map((q) => q.text);

    dispatch({ type: "SET_LOADING", payload: true });
    const questions = await generateAdditionalQuestions(
      state.thema,
      complexity,
      quantityQuestions,
      existsQuestions,
    );
    dispatch({ type: "SET_LOADING", payload: false });

    if (questions) dispatch({ type: "ADD_QUESTIONS", payload: questions });
  }

  // GENERATE FULL QUIZ BY THEMA
  async function generateByThemaHandler(inputThema: string) {
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const quiz = await generateByThema(inputThema, state.quiz.id);

      if (!quiz || !quiz.questions) {
        dispatch({ type: "SET_ERROR", payload: "Failed to generate quiz" });
        return;
      }

      dispatch({ type: "SET_QUIZ", payload: quiz });
    } catch (e) {
      dispatch({ type: "SET_ERROR", payload: "API error" });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  return (
    <Context.Provider
      value={{
        isOpenMW,
        stage,
        state,
        dispatch,
        generateByThemaHandler,
        generateQuestionsHandler,
        completeCreationHandler,
        setIsOpenMW,
      }}
    >
      {children}
    </Context.Provider>
  );
}

export const useAiContext = () => {
  const context = useContext(Context);
  if (!context) {
    throw new Error("useCreateContext err");
  }
  return context;
};
