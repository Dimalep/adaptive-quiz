import styles from "./PageContent.module.css";
import Header from "../header/Header";
import { useAiContext } from "../../AiContext";
import InputThema from "./components/input-thema/InputThema";
import QuestionEditor from "./components/questons-editor/QuestionEditor";
import CompleteCreation from "../../../complete-creation/CompleteCreation";

export default function PageContent() {
  const { state, stage } = useAiContext();

  if (stage === "complete") return <CompleteCreation state={state} />;

  return (
    <div className={styles.main}>
      <Header />

      {state.thema === "" ? <InputThema /> : <QuestionEditor />}
    </div>
  );
}
