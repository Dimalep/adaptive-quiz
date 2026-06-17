import { useState } from "react";
import styles from "./ResetPassword.module.css";
import useUser from "../../../../../../core/api/user-service/useUser";
import { useAuthContext } from "../../../../../../shared/components/AuthProvider";

interface Props {
  onCancel: () => void;
}

export default function ResetPassword({ onCancel }: Props) {
  const { setNewPassword } = useUser();
  const { currentUser } = useAuthContext();

  const [password, setPassword] = useState("");
  const [confimPassword, setConfirmPassword] = useState("");

  const setPasswordHandler = async () => {
    if (!currentUser) return;

    if (password === "") {
      alert("Пароль не может быть пустым");
      return;
    }

    if (password !== confimPassword) return;

    const res = await setNewPassword(currentUser.id, password);

    if (!res) return;

    onCancel();
  };

  return (
    <div className={styles.main}>
      <input
        className={password !== "" ? styles.success_field : styles.edit_field}
        type="text"
        value={password}
        placeholder="Новый пароль"
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        className={
          password === ""
            ? styles.edit_field
            : confimPassword !== password
              ? styles.unsuccess_field
              : styles.success_field
        }
        type="text"
        value={confimPassword}
        placeholder="Подтверждение пароля"
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      <section className={styles.buttons}>
        <button
          className={styles.set}
          type="button"
          onClick={setPasswordHandler}
        >
          Установить пароль
        </button>
        <button className={styles.cancel} type="button" onClick={onCancel}>
          Отменить сброс
        </button>
      </section>
    </div>
  );
}
