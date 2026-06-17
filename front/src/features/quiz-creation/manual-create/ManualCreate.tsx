import { useEffect } from "react";
import StageSelection from "./content/StageSelection";
import CreateProvider from "./create-context/CreateProvider";
import styles from "./ManualCreate.module.css";

export default function ManualCreate() {
  useEffect(() => {
    const root = document.getElementById("root");

    root?.classList.remove(
      "home-page",
      "auth-page",
      "profile-page",
      "create-page",
    );

    root?.classList.add("create-page");
  }, []);

  return (
    <div className={styles.main}>
      <CreateProvider>
        <StageSelection />
      </CreateProvider>
    </div>
  );
}
