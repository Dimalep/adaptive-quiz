import QuizGameAdminContext from "./quiz-game-context/QuizGameAdminContext";
import AdminRoom from "./components/admin-room/AdminRoom";
import { useEffect } from "react";

export default function QuizGameAdmin() {
  useEffect(() => {
    const root = document.getElementById("root");

    root?.classList.remove(
      "home-page",
      "auth-page",
      "profile-page",
      "create-page",
      "game-page",
    );

    root?.classList.add("game-page");
  }, []);

  return (
    <QuizGameAdminContext>
      <AdminRoom />
    </QuizGameAdminContext>
  );
}
