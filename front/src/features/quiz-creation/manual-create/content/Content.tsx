import ChoiceQuestionType from "./components/choice-question-type/ChoiceQuestionType";
import { useCreateContext } from "../create-context/CreateProvider";
import QuestionSlide from "./components/quiestion-slide.tsx/QuestionSlide";
import SettingsSlide from "./components/settings-slide/SettingsSlide";
import styles from "./Content.module.css";
import Header from "./components/header/Header";

export default function Content() {
  const { state } = useCreateContext();

  if (state.editorMode === "settings") {
    return (
      <div className={styles.main}>
        <Header />
        <SettingsSlide />
      </div>
    );
  }

  if (!state.currentQuestion) {
    return (
      <div className={styles.main}>
        <ChoiceQuestionType />
      </div>
    );
  }

  return (
    <div className={styles.main}>
      <Header />
      <QuestionSlide />
    </div>
  );
}
