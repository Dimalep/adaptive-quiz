// import { useState } from "react";
// import type { ProgressForAdmin } from "../../../../../core/api/quiz-game-service/useProgress";
// import styles from "./BigResultList.module.css";
// import BigResultItem from "./components/BigResultItem";
// import SettingsIco from "../../../../../shared/icons/SettingsIco";
// import SettingsMW from "./components/settings-mw/SettingsMW";

// export type ResultType = "precent" | "quantity" | "grade";

// export type ResultUI = {
//   playerName: string;
//   result: string;
//   time: string;
// };

// interface Props {
//   progresses: ProgressForAdmin[] | undefined;
// }

// export default function BigResultList({ progresses }: Props) {
//   const [resultType, setResultType] = useState<ResultType>("quantity");
//   const [grade5, setGrade5] = useState(80);
//   const [grade4, setGrade4] = useState(60);
//   const [grade3, setGrade3] = useState(40);

//   const [isShowRes, setIsShowRes] = useState(false);

//   const [isOpen, setIsOpen] = useState(false);

//   const options = [90, 80, 70, 60, 50, 40, 30, 20, 10];

//   if (!progresses) return null;

//   function formatDuration(ms: number) {
//     const minutes = Math.max(1, Math.floor(ms / 60000));
//     return `${minutes} мин.`;
//   }

//   const filteredList: ResultUI[] = progresses.map((p) => {
//     let result = "";

//     const total = p.quantityAnsweredQuestions;
//     const correct = p.quantityCorrectAnswers;

//     const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

//     if (resultType === "quantity") {
//       result = `${correct} из ${total}`;
//     }

//     if (resultType === "precent") {
//       result = `${percent}%`;
//     }

//     if (resultType === "grade") {
//       if (percent >= grade5) result = "5";
//       else if (percent >= grade4) result = "4";
//       else if (percent >= grade3) result = "3";
//       else result = "2";
//     }

//     const time =
//       p?.createAt && p?.completeAt
//         ? new Date(p.completeAt).getTime() - new Date(p.createAt).getTime()
//         : null;

//     return {
//       playerName: p.player.nickname,
//       result,
//       time: `${!time ? "-" : formatDuration(time)}`,
//     };
//   });

//   return (
//     <div>
//       <div className={styles.main}>
//         <button
//           className={styles.settings_btn}
//           onClick={() => setIsOpen((prev) => !prev)}
//         >
//           <SettingsIco />
//         </button>

//         {/* list */}
//         {!filteredList || filteredList.length === 0 ? (
//           <label>Список пуст</label>
//         ) : (
//           <>
//             <div className={styles.list_header}>
//               <label>игрок</label>
//               <label>
//                 {resultType === "grade"
//                   ? "оценка"
//                   : resultType === "precent"
//                     ? "результат"
//                     : "результат"}
//               </label>
//             </div>
//             {filteredList.map((el, index) => (
//               <BigResultItem key={index} progress={el} isShowRes={isShowRes} />
//             ))}
//           </>
//         )}
//       </div>
//       {/* settings model window*/}
//       <SettingsMW
//         isShowRes={isShowRes}
//         setIsShowResult={setIsShowRes}
//         setResultType={setResultType}
//         options={options}
//         isOpen={isOpen}
//         setIsOpen={setIsOpen}
//         grade3={grade3}
//         grade4={grade4}
//         grade5={grade5}
//         setGrade5={setGrade5}
//         setGrade4={setGrade4}
//         setGrade3={setGrade3}
//       />
//     </div>
//   );
// }
