import Content from "./Content";
import BottomNavigation from "../bottom-navigation/BottomNavigation";
import { useCreateContext } from "../create-context/CreateProvider";
import CompleteCreation from "../../complete-creation/CompleteCreation";

export default function StageSelection() {
  const { stage, state } = useCreateContext();

  if (stage === "creating")
    return (
      <>
        <Content />
        <BottomNavigation />
      </>
    );

  if (stage === "complete") return <CompleteCreation state={state} />;
}
