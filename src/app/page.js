import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.display}>
      <General />
    </div>
  );
}
const General = () => {
  return (
    <div className={styles.general_box}>
      <div>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcIjj97Zc890w_t512IUEMG5G6mhWRYQ2e0w&s"
          className={styles.img}
        ></img>
      </div>
      <div className={styles.info}>
        <div className={styles.name}>
          <h1 className={styles.text}>Heeseung Lee</h1>
          <img src="/verify.png" alt="icon" className={styles.verify}></img>
        </div>
        <p1 className={styles.caption}>
          K-POP IDOL who is under HYBE Entertainment and center of boyband named
          ENHYPEN.
        </p1>
      </div>
      <div className={styles.bottom}>
        <div className={styles.small2}>
          <div className={styles.person}>
            <img src="/person.png" alt="icon"></img>
            <p2>109</p2>
          </div>
          <div className={styles.person}>
            <img src="/paper.png" alt="icon"></img>
            <p2>113</p2>
          </div>
        </div>
        <div className={styles.follow}>
          <p3>Follow</p3>
          <img src="/plus.png"></img>
        </div>
      </div>
    </div>
  );
};
