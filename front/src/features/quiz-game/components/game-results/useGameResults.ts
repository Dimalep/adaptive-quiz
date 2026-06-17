import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { ProgressForAdmin } from "../../../../core/api/quiz-game-service/useProgress";
import useProgress from "../../../../core/api/quiz-game-service/useProgress";
import useGame, { type Game } from "../../../../core/api/quiz-game-service/useGame";
import type { InfoAboutQuiz } from "../../../../core/api/quiz-creation-service/useQuizApi";
import useQuizApi from "../../../../core/api/quiz-creation-service/useQuizApi";

export default function useGameResults() {
  const { gameId } = useParams();

  const [progresses, setProgresses] = useState<ProgressForAdmin[]>();
  const [currentGame, setCurrentGame] = useState<Game>();
  const [infoAboutQuiz, setInfoAboutQuiz] = useState<InfoAboutQuiz>();

  // const { sessionKey } = useParams<{ sessionKey: string }>();
  const { getProgressById, getProgressesBySessionKey } = useProgress();
  const {getGameById} = useGame();
  const {getInfoAboutQuizByQuizId} = useQuizApi()
  const navigate = useNavigate();

  useEffect(() => {
      if(!gameId) return;

      async function load() {
        const game = await getGameById(Number(gameId));

        if(!game) return;
        setCurrentGame(game);

        const infoAboutQuiz = await getInfoAboutQuizByQuizId(game.quizId);
        if(!infoAboutQuiz) return;
        setInfoAboutQuiz(infoAboutQuiz);

        const progresses = await getProgressesBySessionKey(game.key);
        setProgresses(progresses);
      }
  
      load();
  }, [gameId]);

  const goToMain = () => {

    localStorage.removeItem("currentProgress");
    localStorage.removeItem("currentGame");
    localStorage.removeItem("currentQuestionIndex");

    navigate("/");
  }

  return {progresses, getProgressById, goToMain, currentGame, infoAboutQuiz}
}
