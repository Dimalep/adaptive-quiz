import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useQuizApi from "../../../../core/api/quiz-creation-service/useQuizApi";
import useGame from "../../../../core/api/quiz-game-service/useGame";
import type { Quiz } from "../../manual-create/create-context/reducer";

export default function useQuiz() {
  const {quizId} = useParams();
  const [quiz, setQuiz] = useState<Quiz>();

  const {getQuizById} = useQuizApi();
  const {initialGame} = useGame();
  const navigate = useNavigate();

  useEffect(() => {
    const loadQuiz = async () => {
      if (!quizId) return;
      const data = await getQuizById(Number(quizId));
      setQuiz(data);
    };
    loadQuiz();
  }, [quizId]);

  const newQuizSession = async () => {
    const quizSession = await initialGame(Number(quizId));

    if(quizSession === undefined){
      console.log("Error add quiz session");
      return;
    }

    localStorage.setItem("quizSession", JSON.stringify(quizSession));

    navigate(`/quiz/game/admin/${quizSession?.key}`);
  }

  //new
  const newGame = async (quizId: number) => {
    const game = await initialGame(quizId);

    if(!game){
      console.log("Error initial game");
      return;
    }

    navigate(`/quiz/game/admin/${game.key}`);
  }

  return {quiz, newQuizSession, newGame}
}
