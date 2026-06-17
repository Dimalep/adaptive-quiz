import { useState } from "react";
import styles from "./EditUserModelWindow.module.css";
import { useAuthContext } from "../../../../../shared/components/AuthProvider";
import type { AuthResponse } from "../../../../../core/api/user-service/useAuth";
import ResetPassword from "./reset-password/ResetPassword";

interface Props {
  setIsOpen: (value: boolean) => void;
}

export default function EditUserModelWindow({ setIsOpen }: Props) {
  const { currentUser, patchUserHandler } = useAuthContext();

  const [login, setLogin] = useState(currentUser?.username ?? "");
  const [email, setEmail] = useState(currentUser?.email ?? "");

  const [error, setError] = useState<AuthResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [isResetPass, setIsResetPass] = useState(false);

  const saveHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log(
      `${email} - ${currentUser?.email}; ${login} - ${currentUser?.username}`,
    );

    if (login === currentUser?.username && email === currentUser?.email) {
      setIsOpen(false);
      return;
    }

    setLoading(true);

    const data = await patchUserHandler({
      username: login,
      email: email,
      password: "",
    });

    setLoading(false);

    if (data !== undefined) {
      setError(data);
      return;
    }

    setIsOpen(false);
  };

  return (
    <div className={styles.overlay} onClick={() => setIsOpen(false)}>
      <div
        className={styles.main}
        onClick={(e) => {
          e.stopPropagation();
          setError(null);
        }}
      >
        <div className={styles.title}>
          <h4>Редактирование</h4>
          <div onClick={() => setIsOpen(false)}>×</div>
        </div>

        {error && (
          <div className={styles.error}>
            <label>{error.message}</label>
          </div>
        )}

        <div className={styles.content}>
          <form onSubmit={saveHandler}>
            <input
              className={styles.edit_field}
              placeholder="Имя пользователя"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
            />
            <input
              className={styles.edit_field}
              placeholder="Эл. почта"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {!isResetPass ? (
              <div className={styles.passwordWrapper}>
                <label>Нажмите, чтобы сбросить пароль</label>

                <button
                  className={styles.btn}
                  type="button"
                  onClick={() => setIsResetPass(true)}
                >
                  Сбросить
                </button>
              </div>
            ) : (
              <ResetPassword onCancel={() => setIsResetPass(false)} />
            )}

            <button
              className={styles.btn}
              style={{ marginTop: "20px" }}
              type="submit"
              disabled={loading}
            >
              {loading ? <span className={styles.spinner} /> : "Сохранить"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
