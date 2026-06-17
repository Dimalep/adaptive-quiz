import { useEffect, useState } from "react";
import ImageUploader from "../../../../../../../../shared/components/image-uploader/ImageUploader";
import styles from "./Media.module.css";
import useQuizApi from "../../../../../../../../core/api/quiz-creation-service/useQuizApi";
import { useCreateContext } from "../../../../../create-context/CreateProvider";

export default function Media() {
  const [preview, setPreview] = useState<string | null>(null); // blob preview
  const [imageUrl, setImageUrl] = useState<string | null>(null); // backend url

  const { upload, deleteFile } = useQuizApi();
  const { dispatch, state } = useCreateContext();

  useEffect(() => {
    setPreview(null);

    if (state.currentQuestion?.imageUrl) {
      setImageUrl(
        `${import.meta.env.VITE_QUIZ_CREATION_ADDRESS}${state.currentQuestion.imageUrl}`,
      );
    } else {
      setImageUrl(null);
    }
  }, [state.currentQuestion]);

  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const uploadHandler = async (file: File) => {
    const localUrl = URL.createObjectURL(file);
    setPreview(localUrl);

    const fileUrl = await upload(file);

    const normalized = fileUrl
      ? fileUrl.startsWith("/")
        ? fileUrl.slice(1)
        : fileUrl
      : "";

    console.log("File uploaded: ", normalized);

    if (fileUrl) {
      const fullUrl = `${import.meta.env.VITE_QUIZ_CREATION_ADDRESS}${normalized}`;

      setImageUrl(fullUrl);

      dispatch({
        type: "UPLOAD_FILE",
        payload: { imageUrl: normalized },
      });
    }
  };

  const deleteFileHandler = async () => {
    if (!imageUrl) return;

    const fileName = imageUrl.split("/").pop();

    if (fileName) {
      await deleteFile(fileName);
      setPreview(null);
      setImageUrl(null);
    } else {
      alert("Ошибка удаления файла");
    }

    dispatch({
      type: "UPLOAD_FILE",
      payload: { imageUrl: "" },
    });
  };

  const currentValue = preview || imageUrl;

  return (
    <>
      <h3 className={styles.title}>Медиа</h3>

      <div className={styles.main}>
        {currentValue && (
          <span className={styles.remove} onClick={deleteFileHandler}>
            Убрать
          </span>
        )}

        <div className={styles.content}>
          <ImageUploader
            backgroundColor="#160d27"
            value={currentValue}
            onChange={uploadHandler}
          />
        </div>
      </div>
    </>
  );
}
