import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Player } from "../../../core/api/quiz-game-service/usePlayer";
import type { GameDTO } from "../../../core/api/quiz-game-service/useGame";
import useQuizHubPlayer from "../../../core/api/quiz-game-service/useQuizHubPlayer";
import useQuizApi, {
  type InfoAboutQuiz,
} from "../../../core/api/quiz-creation-service/useQuizApi";
import type {
  AnswerResult,
  PlayerProgress,
} from "../../../core/api/quiz-game-service/useProgress";
import type { Question } from "../../quiz-creation/manual-create/create-context/reducer";
import usePlayer from "../../../core/api/quiz-game-service/usePlayer";
import useGame from "../../../core/api/quiz-game-service/useGame";

interface QuizGamePlayerContextType {
  nextAnswers: string[];
  pastAnswers: string[];

  answersHistory: AnswerHistory[];

  toAnsweredLoading: boolean;
  isEdit: boolean;
  infoAboutQuiz: InfoAboutQuiz | undefined;
  curQuestion: Question | undefined;
  toAnswer: (answerId: string[]) => void;
  sessionKey: string | undefined;
  players: Player[] | undefined;
  currentGame: GameDTO | undefined;
  currentProgress: PlayerProgress | undefined;
  currentPlayer: Player | undefined;
  startGame: () => void;
  selectCurrentQuestion: (questionId: string) => void;
  finishGame: () => void;
  changeName: (name: string) => void;
  setIsEdit: (value: boolean) => void;
  setAnswersHistory: (value: AnswerHistory[]) => void;
  leaveCount: () => void;

  openPrevQuestion: () => void;
  openNextQuestion: () => void;
}

//#region
export interface AnswerHistory {
  questionId: string;
  text: string;
  answerId: string[];
}
//#endregion

const PlayerContext = createContext<QuizGamePlayerContextType | undefined>(
  undefined,
);

export default function QuizGamePlayerContext({
  children,
}: {
  children: React.ReactNode;
}) {
  // any stats
  const [isEdit, setIsEdit] = useState(false);
  const [currentPlayer, setCurrentPlayer] = useState<Player | undefined>();
  const [infoAboutQuiz, setInfoAboutQuiz] = useState<InfoAboutQuiz | undefined>(
    undefined,
  );

  const [answersHistory, setAnswersHistory] = useState<AnswerHistory[]>(() => {
    const stored = localStorage.getItem("answersHistory");
    return stored ? JSON.parse(stored) : [];
  });

  //#region NAVIGATION
  const [nextAnswers, setNextAnswers] = useState<string[]>(() => {
    const stored = localStorage.getItem("nextAnswers");
    return stored ? JSON.parse(stored) : [];
  });
  const [pastAnswers, setPastAnswers] = useState<string[]>(() => {
    const stored = localStorage.getItem("pastAnswers");
    return stored ? JSON.parse(stored) : [];
  });
  //#endregion

  const { getInfoAboutQuizByQuizId } = useQuizApi();
  const { getOrCreatePlayer } = usePlayer();
  const { sessionKey } = useParams();
  const { getGameBySessionKey } = useGame();
  const navigate = useNavigate();

  const {
    connection,
    players,
    currentGame,
    setCurrentGame,
    currentProgress,
    curQuestion,
    setToAnsweredLoading,
    toAnsweredLoading,
  } = useQuizHubPlayer(sessionKey, currentPlayer);

  useEffect(() => {
    async function init() {
      if (!sessionKey) return;

      // Getting game
      const game = await getGameBySessionKey(sessionKey);
      console.log("Current game: ", game);

      if (!game) {
        console.log("Error get game");
        return;
      }

      setCurrentGame(game);

      // Getting player (player)
      const player = await getOrCreatePlayer(game.id, "player");
      console.log("Current player: ", player);

      if (!player) {
        console.log("Игрок не создан");
        return;
      }

      setCurrentPlayer(player);
      localStorage.setItem("currentPlayer", JSON.stringify(player));
    }

    init();
  }, [sessionKey]);

  useEffect(() => {
    if (!currentGame) {
      console.log("current game is undefined");
      return;
    }

    // Get info aboud quiz
    (async () => {
      const infoAboutQuizFromBack = await getInfoAboutQuizByQuizId(
        currentGame.quizId,
      );
      setInfoAboutQuiz(infoAboutQuizFromBack);
    })();

    return () => {};
  }, [currentGame]);

  useEffect(() => {
    localStorage.setItem("answersHistory", JSON.stringify(answersHistory));
  }, [answersHistory]);

  useEffect(() => {
    localStorage.setItem("prevAnswers", JSON.stringify(pastAnswers));
  }, [pastAnswers]);

  useEffect(() => {
    localStorage.setItem("nextAnswers", JSON.stringify(nextAnswers));
  }, [nextAnswers]);

  useEffect(() => {
    if (!curQuestion) return;

    if (pastAnswers.includes(curQuestion.id)) return;

    setPastAnswers((prev) => [...prev, curQuestion.id]);
  }, [curQuestion]);

  // Prev question
  async function openPrevQuestion() {
    if (pastAnswers.length === 0) return;

    if (!curQuestion) {
      selectCurrentQuestion(pastAnswers[pastAnswers.length - 1]);
      return;
    }

    const current = pastAnswers[pastAnswers.length - 1];
    const prev = pastAnswers[pastAnswers.length - 2];

    if (!current || !prev) return;

    // 1. переносим текущий в next
    setNextAnswers((prevNext) => [...prevNext, current]);

    // 2. убираем текущий из past
    setPastAnswers((prevPast) => prevPast.slice(0, -1));

    // 3. переключаем вопрос
    await selectCurrentQuestion(prev);
  }

  // Next question
  async function openNextQuestion() {
    if (nextAnswers.length === 0) return;

    const next = nextAnswers[nextAnswers.length - 1];

    if (!next) return;

    // 1. добавляем в past
    setPastAnswers((prevPast) => [...prevPast, next]);

    // 2. убираем из next
    setNextAnswers((prevNext) => prevNext.slice(0, -1));

    // 3. переключаем вопрос
    await selectCurrentQuestion(next);
  }

  // LEAVE COUNTER
  async function leaveCount() {
    if (!currentProgress) return;
    await connection?.invoke("LeaveCount", sessionKey, currentProgress.id);
  }

  // Select past question
  const selectCurrentQuestion = async (questionId: string) => {
    // dont delete me
    setIsEdit(true);

    await connection?.invoke(
      "SelectCurrentQuestion",
      questionId,
      currentGame?.quizId,
    );
  };

  const startGame = async () => {
    await connection?.invoke("StartGame", sessionKey, currentPlayer?.id);
  };

  const finishGame = async () => {
    await connection?.invoke("FinishGame", sessionKey, currentPlayer?.id);

    localStorage.removeItem("pastAnswers");
    localStorage.removeItem("nextAnswers");
    localStorage.removeItem("answersHistory");

    navigate(`/player-result/${currentProgress?.id}`);
  };

  const changeName = async (name: string) => {
    if (!currentPlayer) return;

    const changedPlayer: Player = {
      id: currentPlayer.id,
      nickname: name,
      role: currentPlayer.role,
    };

    await connection?.invoke("ChangeName", changedPlayer, sessionKey);
  };

  const toAnswer = async (answerId: string[]) => {
    if (!curQuestion) {
      console.log("Error to answer. Current question is null.");
      return;
    }

    if (!currentGame) {
      console.log("Error to anser, Current game is null");
      return;
    }

    if (!currentPlayer) {
      console.log("Error to anser, Current player is null");
      return;
    }

    // Answer history
    const existingAnswerInHistory = answersHistory.find(
      (ah) => ah.questionId === curQuestion.id,
    );

    if (existingAnswerInHistory) {
      // обновляем существующий ответ
      setAnswersHistory((prev) =>
        prev.map((ah) =>
          ah.questionId === curQuestion.id ? { ...ah, answerId: answerId } : ah,
        ),
      );
    } else {
      // добавляем новый
      setAnswersHistory((prev) => [
        ...prev,
        {
          questionId: curQuestion.id,
          text: curQuestion.text,
          answerId: answerId,
        },
      ]);
    }

    // set loading
    setToAnsweredLoading(true);

    const toAnswerRequest = {
      sessionKey: currentGame.key,
      questionId: curQuestion.id,
      answersIds: answerId,
      quizId: currentGame.quizId,
      playerId: currentPlayer.id,
      gameId: currentGame.id,
    };

    console.log("Send to back this answer - ", toAnswerRequest);

    connection?.invoke("ToAnswer", toAnswerRequest);
  };

  return (
    <PlayerContext.Provider
      value={{
        nextAnswers,
        pastAnswers,
        answersHistory,
        toAnsweredLoading,
        isEdit,
        setIsEdit,
        infoAboutQuiz,
        curQuestion,
        toAnswer,
        sessionKey,
        players,
        currentGame,
        startGame,
        selectCurrentQuestion,
        currentProgress,
        finishGame,
        currentPlayer,
        changeName,
        setAnswersHistory,
        leaveCount,
        openPrevQuestion,
        openNextQuestion,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export const useQuizGamePlayerContext = () => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error("useCreateContext err");
  }
  return context;
};

export interface ActualProgress {
  id: number;
  questions: ActualQuestion[];
}

export interface ActualQuestion {
  id: string;
  index: number;
  type: string;
  answers: AnswerResult[];
}
