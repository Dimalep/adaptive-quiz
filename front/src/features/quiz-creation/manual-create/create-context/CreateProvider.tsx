import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";
import type { Action, CreateState, Quiz } from "./reducer";
import reducer from "./reducer";
import { useAuthContext } from "../../../../shared/components/AuthProvider";
import useQuizApi from "../../../../core/api/quiz-creation-service/useQuizApi";

interface CreateContextType {
  stage: "complete" | "creating";
  state: CreateState;
  dispatch: React.Dispatch<Action>;
  completeCreation: () => void;
}

const CreateContext = createContext<CreateContextType | undefined>(undefined);

export default function CreateProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [stage, setStage] = useState<"complete" | "creating">("creating");

  const { currentUser, isAuthenticated } = useAuthContext();
  const { updateQuiz } = useQuizApi();

  const initialState: CreateState = {
    quiz: {
      id: 0,
      userId: 0,
      title: "",
      description: "",
      quantityQuestions: 0,
      questions: [],
    },
    currentQuestion: undefined,
    editorMode: "slide",
  };

  const [state, dispatch] = useReducer(reducer, initialState, (initial) => {
    const saved = localStorage.getItem("quizDraft");

    if (!saved) return initial;

    const parsed = JSON.parse(saved);

    return {
      ...initial,
      quiz: parsed.quiz,
      currentQuestion: parsed.currentQuestion,
    };
  });

  useEffect(() => {
    const quiz = localStorage.getItem("quizDraft");

    if (quiz === null) {
      if (!currentUser) return;

      const data: Quiz = {
        id: 0,
        userId: 0,
        title: "",
        description: "",
        quantityQuestions: 0,
        questions: [],
      };

      dispatch({
        type: "UPDATE_QUIZ",
        payload: {
          data: data,
        },
      });

      localStorage.setItem(
        "quizDraft",
        JSON.stringify({
          quiz: data,
          currentQuestion: undefined,
        }),
      );
    } else {
      dispatch({
        type: "UPDATE_QUIZ",
        payload: { data: JSON.parse(quiz).quiz },
      });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "quizDraft",
      JSON.stringify({
        quiz: state.quiz,
        currentQuestion: state.currentQuestion,
      }),
    );
  }, [state.quiz, state.currentQuestion]);

  // COMPLETE CREATION
  const completeCreation = async () => {
    if (isAuthenticated) {
      if (!currentUser) return;

      const req = {
        quiz: state.quiz,
        userId: currentUser.id,
      };

      await updateQuiz(req);
    }

    setStage("complete");
  };

  return (
    <CreateContext.Provider
      value={{
        stage,
        state,
        dispatch,
        completeCreation,
      }}
    >
      {children}
    </CreateContext.Provider>
  );
}

export const useCreateContext = () => {
  const context = useContext(CreateContext);
  if (!context) {
    throw new Error("useCreateContext err");
  }
  return context;
};
