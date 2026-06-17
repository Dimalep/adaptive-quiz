import { useNavigate } from "react-router-dom";
import styles from "./Header.module.css";
import { useAuthContext } from "../../../../../../shared/components/AuthProvider";
export default function Header() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthContext();

  return (
    <div className={styles.main}>
      <button
        className={`
        ${styles.btn}
      `}
        onClick={() => navigate("/")}
      >
        Главная
      </button>
      {isAuthenticated && (
        <button
          className={`
        ${styles.btn}
      `}
          onClick={() => navigate("/profile")}
        >
          Профиль
        </button>
      )}
    </div>
  );
}
