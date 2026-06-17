import styles from "./Home.module.css";
import Header from "./components/header/Header";
import { useEffect } from "react";
import Connect from "./components/connect-to-quiz/Connect";
import GoToGenerate from "./components/create-quiz/go-to-generate/GoToGenerate";
import GoToManualCreation from "./components/create-quiz/go-to-manual-creation/GoToManualCreation";

export default function Home() {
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

    root?.classList.add("home-page");
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Header />

        <section className={styles.text_section}>
          <h2 className={styles.title}>ATS</h2>
          <h3 className={styles.subtitle}>система адаптивного тестирования</h3>
          <p className={styles.description}>
            Подключайтесь по коду или создавайте собственные квизы за пару
            секунд.
          </p>
        </section>

        <section className={styles.connect_section}>
          <Connect />
        </section>

        <section className={styles.creation_section}>
          <GoToManualCreation />

          <GoToGenerate />
        </section>
      </div>

      <section className={styles.footer}>Конец</section>
    </div>
  );
}
