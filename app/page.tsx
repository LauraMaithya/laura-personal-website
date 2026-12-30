import Image from "next/image";
import styles from "./home.module.css";

export default function Home() {
  return (
    <main className={`page-container ${styles.hero}`}>
      <div className={styles.composition}>

        <h1
          className={styles.heading}
          aria-label="Between logic and wonder"
        >
          <span className={styles.between}>Between</span>
          <span className={styles.logic}>Logic &amp;</span>
          <span className={styles.wonder}>Wonder</span>
        </h1>

        <div className={styles.pinkShape} aria-hidden="true" />

        <div className={styles.portrait}>
          <Image
            src="/images/image3-cutout-refined.png"
            alt="Laura smiling in the sunlight"
            fill
            sizes="(max-width: 900px) 100vw, 60vw"
            preload
            className={styles.portraitImage}
          />
        </div>

        <aside className={styles.note}>
          <p>
            I explore big questions at the intersection of
            people, ideas, and technology.
          </p>
          <span aria-hidden="true" className={styles.noteLine} />
        </aside>

        <div className={styles.intro}>
          <span className={styles.accent} aria-hidden="true">
            {"///"}
          </span>
          <p>
            A personal space for curiosity, research,
            technology, travel, and exploration.
          </p>
        </div>

        <p className={styles.caption}>
          Curiosity × Research × Technology × Travel × Exploration
        </p>

      </div>
    </main>
  );
}






