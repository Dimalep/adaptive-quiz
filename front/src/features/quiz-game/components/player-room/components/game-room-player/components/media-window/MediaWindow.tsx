import styles from "./MediaWindow.module.css";

interface Props {
  fileUrl: string | undefined;
  onClose: () => void;
}

export default function MediaWindow({ fileUrl, onClose }: Props) {
  if (!fileUrl)
    return (
      <div className={styles.overlay}>
        <div className={styles.main}>
          <div className={styles.header}>
            <label className={styles.title}>Медиа</label>

            <button className={styles.close} onClick={onClose}>
              ✕
            </button>
          </div>
          <div className={styles.main}>Ошибка получения файла</div>
        </div>
      </div>
    );

  const baseUrl = import.meta.env.VITE_QUIZ_CREATION_ADDRESS;

  const isImage = fileUrl.match(/\.(png|jpg|jpeg|gif|webp)$/i);

  const isPdf = fileUrl.endsWith(".pdf");

  return (
    <div className={styles.overlay}>
      <div className={styles.main}>
        <div className={styles.header}>
          <label className={styles.title}>Медиа</label>

          <button className={styles.close} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles.content}>
          {isImage ? (
            <img
              src={`${baseUrl}${fileUrl}`}
              alt="media"
              className={styles.image}
            />
          ) : isPdf ? (
            <iframe src={`${baseUrl}${fileUrl}`} className={styles.iframe} />
          ) : (
            <label>Предпросмотр недоступен</label>
          )}
        </div>

        <div className={styles.footer}>
          <a href={fileUrl} download target="_blank">
            <button className={styles.button}>Скачать</button>
          </a>

          <button className={styles.button} onClick={onClose}>
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}
