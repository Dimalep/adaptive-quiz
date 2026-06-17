import { useEffect } from "react";
import AiContext from "./AiContext";
import PageContent from "./components/page-content/PageContent";

export default function AiCreate() {
  useEffect(() => {
    const root = document.getElementById("root");

    root?.classList.remove(
      "home-page",
      "auth-page",
      "profile-page",
      "create-page",
      "game-page",
      "generate-page",
    );

    root?.classList.add("generate-page");
  }, []);

  return (
    <AiContext>
      <PageContent />
    </AiContext>
  );
}
