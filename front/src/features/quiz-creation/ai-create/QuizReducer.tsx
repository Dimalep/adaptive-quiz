import type { Question, Quiz } from "../manual-create/create-context/reducer";

export interface GenerateState {
  currentQuestion: Question | undefined;
  thema: string;
  quiz: Quiz;
  loading: boolean;
  error: string | null;
}

type GenerateAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_THEMA"; payload: string }
  | { type: "SET_QUIZ"; payload: Quiz }
  | { type: "SET_CURRENT_QUESTION"; payload: Question }
  | { type: "SET_CURRENT_QUESTION_TEXT"; payload: string }
  | { type: "SET_CURRENT_QUESTION_AS_NULL" }
  | { type: "SET_QUIZ_TITLE"; payload: string }
  | { type: "SET_QUIZ_DESCRIPTION"; payload: string }
  | { type: "SET_QUESTION_COMPLEXITY"; payload: number }
  | {
      type: "SET_ANSWER_TEXT";
      payload: { answerId: string; answerText: string };
    }
  | { type: "ADD_QUESTIONS"; payload: Question[] }
  | { type: "COUNT_QUESTIONS" }
  | { type: "DELETE_CURRENT_QUESTION" }
  | { type: "SET_USER_ID"; payload: number }
  | {
      type: "SET_CORRECT_ANSWER";
      payload: { isCorrect: boolean; answerId: string };
    }
  | { type: "SET_QUANTITY_ANSWERS"; payload: string }
  | { type: "SET_ERROR"; payload: string };

export default function quizReducer(
  state: GenerateState,
  action: GenerateAction,
) {
  switch (action.type) {
    case "SET_ERROR": {
      return {
        ...state,
        error: action.payload,
      };
    }
    case "SET_QUANTITY_ANSWERS": {
      if (!state.currentQuestion) return state;

      return {
        ...state,
        currentQuestion: {
          ...state.currentQuestion,
          type: action.payload,
        },
        quiz: {
          ...state.quiz,
          questions: state.quiz.questions.map((q) =>
            q.id === state.currentQuestion!.id
              ? { ...q, type: action.payload }
              : q,
          ),
        },
      };
    }
    case "SET_CORRECT_ANSWER": {
      if (!state.currentQuestion) return state;

      const isButtons = state.currentQuestion.type === "buttons";

      return {
        ...state,

        // currentQuestion
        currentQuestion: {
          ...state.currentQuestion,
          answers: state.currentQuestion.answers.map((a) => {
            if (isButtons) {
              // только один true
              return {
                ...a,
                isCorrect: a.id === action.payload.answerId,
              };
            } else {
              // toggle (checkboxes)
              if (a.id === action.payload.answerId) {
                return {
                  ...a,
                  isCorrect: !a.isCorrect,
                };
              }
              return a;
            }
          }),
        },

        // quiz.questions
        quiz: {
          ...state.quiz,
          questions: state.quiz.questions.map((q) =>
            q.id === state.currentQuestion!.id
              ? {
                  ...q,
                  answers: q.answers.map((a) => {
                    if (isButtons) {
                      return {
                        ...a,
                        isCorrect: a.id === action.payload.answerId,
                      };
                    } else {
                      if (a.id === action.payload.answerId) {
                        return {
                          ...a,
                          isCorrect: !a.isCorrect,
                        };
                      }
                      return a;
                    }
                  }),
                }
              : q,
          ),
        },
      };
    }
    case "SET_USER_ID": {
      return {
        ...state,
        quiz: {
          ...state.quiz,
          userId: action.payload,
        },
      };
    }
    case "DELETE_CURRENT_QUESTION": {
      if (!state.currentQuestion) return state;

      const newQuestionList = state.quiz.questions.filter(
        (q) => q.id !== state.currentQuestion?.id,
      );

      return {
        ...state,
        quiz: {
          ...state.quiz,
          questions: newQuestionList,
        },
        currentQuestion: undefined,
      };
    }
    case "COUNT_QUESTIONS": {
      return {
        ...state,
        quiz: {
          ...state.quiz,
          quantityQuestions: state.quiz.questions.length,
        },
      };
    }
    case "ADD_QUESTIONS": {
      return {
        ...state,
        quiz: {
          ...state.quiz,
          questions: [...state.quiz.questions, ...action.payload],
        },
      };
    }
    case "SET_ANSWER_TEXT": {
      if (!state.currentQuestion) return state;

      const { answerId, answerText } = action.payload;

      return {
        ...state,
        currentQuestion: {
          ...state.currentQuestion,
          answers: state.currentQuestion.answers.map((a) =>
            a.id === answerId ? { ...a, text: answerText } : a,
          ),
        },
        quiz: {
          ...state.quiz,
          questions: state.quiz.questions.map((q) =>
            q.id === state.currentQuestion?.id
              ? {
                  ...q,
                  answers: q.answers.map((a) =>
                    a.id === answerId ? { ...a, text: answerText } : a,
                  ),
                }
              : q,
          ),
        },
      };
    }
    case "SET_QUESTION_COMPLEXITY": {
      if (!state.currentQuestion) return state;

      return {
        ...state,
        currentQuestion: {
          ...state.currentQuestion,
          complexity: action.payload,
        },
        quiz: {
          ...state.quiz,
          questions: state.quiz.questions.map((q) =>
            q.id === state.currentQuestion?.id
              ? { ...q, complexity: action.payload }
              : q,
          ),
        },
      };
    }
    case "SET_QUIZ_DESCRIPTION":
      return {
        ...state,
        quiz: {
          ...state.quiz,
          description: action.payload,
        },
      };
    case "SET_QUIZ_TITLE":
      return {
        ...state,
        quiz: {
          ...state.quiz,
          title: action.payload,
        },
      };
    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };
    case "SET_THEMA":
      return {
        ...state,
        thema: action.payload,
      };
    case "SET_QUIZ":
      return {
        ...state,
        quiz: action.payload,
      };
    case "SET_CURRENT_QUESTION":
      return {
        ...state,
        currentQuestion: action.payload,
      };
    case "SET_CURRENT_QUESTION_TEXT":
      if (!state.currentQuestion) return state;

      return {
        ...state,
        currentQuestion: {
          ...state.currentQuestion,
          text: action.payload,
        },
        quiz: {
          ...state.quiz,
          questions: state.quiz.questions.map((q) =>
            q.id === state.currentQuestion?.id
              ? { ...q, text: action.payload }
              : q,
          ),
        },
      };
    case "SET_CURRENT_QUESTION_AS_NULL":
      return {
        ...state,
        currentQuestion: undefined,
      };
  }
}
