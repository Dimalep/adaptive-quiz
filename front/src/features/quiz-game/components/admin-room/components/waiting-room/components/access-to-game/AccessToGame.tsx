import { useState } from "react";
import styles from "./AccessToGame.module.css";
import { QRCodeSVG } from "qrcode.react";
import CopyIco from "../../../../../../../../shared/icons/CopyIco";

interface Props {
  sessionKey: string;
}

export default function AccessToGame({ sessionKey }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyKey = async () => {
    if (!sessionKey) return;

    await navigator.clipboard.writeText(sessionKey);
    setCopied(true);

    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div>
      {/* access */}
      <div className={styles.access}>
        <div className={styles.access_info}>
          <div className={styles.session_code}>
            <span>Ключ</span>
            {/* CODE */}
            <div className={styles.key}>
              <h3>{!sessionKey ? "---" : sessionKey}</h3>
              <button onClick={copyKey}>
                {copied ? <CopyIco /> : <CopyIco />}
              </button>
            </div>
          </div>

          <div
            className={styles.qr_code}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            QR
          </div>
        </div>

        {isOpen && (
          <div className={styles.qr}>
            <QRCodeSVG
              value={`https://vkrapp.ru/quiz/game/player/${sessionKey}`}
              size={256}
            ></QRCodeSVG>
          </div>
        )}
      </div>
    </div>
  );
}
