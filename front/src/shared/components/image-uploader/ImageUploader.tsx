import { useRef, useEffect, useState } from "react";
import styles from "./ImgaeUploader.module.css";

interface Props {
  value?: string | File | null;
  onChange: (file: File) => void;
  backgroundColor?: string;
}

export default function ImageUploader({
  value,
  onChange,
  backgroundColor = "white",
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [localUrl, setLocalUrl] = useState<string | null>(null);

  const src = value instanceof File ? localUrl : value;

  useEffect(() => {
    if (value instanceof File) {
      const url = URL.createObjectURL(value);
      setLocalUrl(url);

      return () => URL.revokeObjectURL(url);
    } else {
      setLocalUrl(null);
    }
  }, [value]);

  function getFileType(
    input: string | File,
  ): "image" | "pdf" | "doc" | "pptx" | "other" {
    if (input instanceof File) {
      if (input.type.startsWith("image")) return "image";
    }

    if (typeof input === "string") {
      if (input.startsWith("blob:")) return "image";

      const name = input.split("?")[0].toLowerCase();

      if (name.match(/\.(png|jpg|jpeg|gif|webp)$/)) return "image";
      if (name.endsWith(".pdf")) return "pdf";
      if (name.endsWith(".doc") || name.endsWith(".docx")) return "doc";
      if (name.endsWith(".ppt") || name.endsWith(".pptx")) return "pptx";
    }

    return "other";
  }

  const fileType = value ? getFileType(value) : null;

  const openInGoogleViewer = (url: string) => {
    const viewerUrl = `https://docs.google.com/gview?url=${encodeURIComponent(
      url,
    )}&embedded=true`;

    window.open(viewerUrl, "_blank");
  };

  const fileChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onChange(file);
  };

  const pasteHandler = (e: React.ClipboardEvent) => {
    const items = e.clipboardData.items;

    for (const item of items) {
      if (item.type.startsWith("image")) {
        const file = item.getAsFile();
        if (file) onChange(file);
      }
    }
  };

  const dropHandler = (e: React.DragEvent) => {
    e.preventDefault();

    const file = e.dataTransfer.files?.[0];
    if (file) onChange(file);
  };

  const dragOverHandler = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div
      className={styles.wrapper}
      style={{ backgroundColor }}
      onPaste={pasteHandler}
    >
      {value && src ? (
        <div className={styles.previewBox}>
          {fileType === "image" ? (
            <img className={styles.image} src={src} alt="preview" />
          ) : fileType === "pdf" ? (
            <iframe className={styles.iframe} src={src} />
          ) : fileType === "doc" || fileType === "pptx" ? (
            <div className={styles.fileBlock}>
              <p className={styles.fileName}>📄 Документ</p>

              <div className={styles.actions}>
                {typeof value === "string" && (
                  <>
                    <a className={styles.link} href={value} target="_blank">
                      Скачать
                    </a>

                    <button
                      className={styles.button}
                      onClick={() => openInGoogleViewer(value)}
                    >
                      Открыть
                    </button>
                  </>
                )}
              </div>
            </div>
          ) : (
            typeof value === "string" && (
              <a href={value} target="_blank">
                Скачать файл
              </a>
            )
          )}
        </div>
      ) : (
        <div
          className={styles.uploadBox}
          style={{ backgroundColor }}
          onClick={() => inputRef.current?.click()}
          onDrop={dropHandler}
          onDragOver={dragOverHandler}
        >
          <p className={styles.text}>📁 Нажми или перетащи файл сюда</p>
          <p className={styles.subtext}>PNG, JPG, PDF, DOC, PPTX</p>

          <input
            ref={inputRef}
            type="file"
            accept=".png,.jpg,.jpeg,.pdf,.doc,.docx,.ppt,.pptx"
            onChange={fileChangeHandler}
            className={styles.hiddenInput}
          />
        </div>
      )}
    </div>
  );
}
