import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./shared/styles/app_styles.css";

import { AuthProvider } from "./shared/components/AuthProvider";
import ScrollToStart from "./shared/components/scroll-to-start/ScrollToStart";
import ManualCreate from "./features/quiz-creation/manual-create/ManualCreate";
import Authorization from "./features/authorization/Authorization";
// import CompleteCreation from "./features/quiz-creation/complete-creation/CompleteCreation";
import Profile from "./features/profile/Profile";
import QuizGamePlayer from "./features/quiz-game/QuizGamePlayer";
import QuizGameAdmin from "./features/quiz-game/QuizGameAdmin";
import PlayerResult from "./features/player-result/PlayerResult";
import GameResults from "./features/quiz-game/components/game-results/GameResults";

import Lenis from "@studio-freight/lenis";
import { useEffect } from "react";
import Home from "./features/home2/Home";
import AiCreate from "./features/quiz-creation/ai-create/AiCreate";

function App() {
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <ScrollToStart />
      <AuthProvider>
        <Routes>
          <Route path="/auth" element={<Authorization />} />
          <Route path="/" element={<Home />} />
          <Route path="/quiz/create" element={<ManualCreate />} />
          <Route path="/quiz/generate" element={<AiCreate />} />
          <Route
            path="quiz/game/player/:sessionKey"
            element={<QuizGamePlayer />}
          />
          <Route
            path="quiz/game/admin/:sessionKey"
            element={<QuizGameAdmin />}
          />
          <Route path="profile" element={<Profile />} />
          <Route path="game-result/:gameId" element={<GameResults />} />
          <Route path="player-result/:progressId" element={<PlayerResult />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
