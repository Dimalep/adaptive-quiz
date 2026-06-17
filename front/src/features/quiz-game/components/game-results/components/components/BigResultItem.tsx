// import styles from "./BigResultItem.module.css";
// import type { ResultUI } from "../BigResultList";

// interface Props {
//   // progress: ProgressForAdmin;
//   progress: ResultUI;
//   // resultType: ResultType;
//   isShowRes?: boolean;
// }

// export default function BigResultItem({ progress, isShowRes = false }: Props) {
//   return (
//     <div className={styles.item}>
//       <div className={styles.left}>
//         <div className={styles.avatar}>
//           {progress.playerName[0]?.toUpperCase()}
//         </div>

//         <span className={styles.nickname}>{progress.playerName}</span>
//       </div>

//       {isShowRes && (
//         <div className={styles.result}>
//           <div className={styles.result_time_div}>
//             <label className={styles.result_time}>{progress.time}</label>
//           </div>
//         </div>
//       )}

//       <span className={styles.result_value}>{progress.result}</span>
//     </div>
//   );
// }
