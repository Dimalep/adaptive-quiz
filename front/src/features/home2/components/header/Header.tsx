import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Profile from "../../../../shared/icons/Profile";
import { useAuthContext } from "../../../../shared/components/AuthProvider";

import styles from "./Header.module.css";
import commonStyles from "./../../common-home-styles.module.css";
import Logout from "../../../../shared/icons/Logout";
import Login from "../../../../shared/icons/Login";
import Success from "../../../../shared/icons/Success";
import Unsuccess from "../../../../shared/icons/Unsuccess";

export default function Header() {
  const { isAuthenticated, logoutHandler, currentUser } = useAuthContext();

  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState<{
    top: number;
    left: number;
  } | null>(null);

  const profileRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const navigate = useNavigate();

  const toggleMenu = () => {
    if (profileRef.current) {
      const rect = profileRef.current.getBoundingClientRect();

      setCoords({
        top: rect.bottom + 10,
        left: rect.right - 220,
      });
    }

    setIsOpen((prev) => !prev);
  };

  // закрытие при клике вне
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      <header className={`${styles.main} ${commonStyles.card}`}>
        {/* <Logo /> */}
        <h3>ATS</h3>

        <div ref={profileRef} className={styles.profile} onClick={toggleMenu}>
          <div className={styles.profile_icon}>
            {isAuthenticated ? <Success /> : <Unsuccess />}
            <Profile />
          </div>
        </div>
      </header>

      {isOpen && coords && (
        <div
          ref={dropdownRef}
          className={styles.dropdown}
          style={{
            top: coords.top,
            left: coords.left,
          }}
        >
          {isAuthenticated ? (
            <>
              <div className={styles.user}>
                <div className={styles.username_block}>
                  <span className={styles.label}>username</span>
                  <span className={styles.name}>{currentUser?.username}</span>
                </div>

                <button
                  className={styles.secondary_btn}
                  onClick={() => navigate("/profile")}
                >
                  <Profile />
                  <label>Профиль</label>
                </button>
              </div>

              <button className={styles.logout_btn} onClick={logoutHandler}>
                <Logout />
                <label>Выйти</label>
              </button>
            </>
          ) : (
            <button
              className={styles.login_btn}
              onClick={() => navigate("/auth")}
            >
              <Login />
              <label>Войти</label>
            </button>
          )}
        </div>
      )}
    </>
  );
}
