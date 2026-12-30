import Image from "next/image";
import styles from "./journey.module.css";

export default function Journey() {
  return (
    <main className={`page-container ${styles.journey}`}>

      <div className={styles.composition}>

        <section className={styles.introduction}>

          <h1 className={styles.heading}>
            <span>Exploration</span>
            <span>Journal</span>
          </h1>

          <p className={styles.description}>
            Travels, discoveries and moments
            that keep me curious.
          </p>

          <span className={styles.line} aria-hidden="true" />

          <details className={styles.story}>
            <summary>A note on exploration</summary>

            <p>
              Exploration is not always about going somewhere
              far away. Sometimes, it is about noticing the
              familiar from a different perspective, embracing
              new experiences and remaining curious about
              what lies beyond the everyday.
            </p>
          </details>

        </section>

        <section className={styles.collage} aria-label="Personal journal">

          <div className={styles.pinkShape} aria-hidden="true" />

          <figure className={styles.photograph}>

            <span className={styles.tape} aria-hidden="true" />

            <div className={styles.imageContainer}>
              <Image
                src="/images/image5.jpeg"
                alt="Laura standing on a staircase overlooking the city at night"
                fill
                sizes="(max-width: 900px) 80vw, 35vw"
                className={styles.image}
              />
            </div>

            <figcaption>
              A different perspective.
            </figcaption>

          </figure>

          <aside className={styles.note}>
            <span className={styles.accent} aria-hidden="true">
              {"///"}
            </span>

            <h2>Little discoveries</h2>

            <p>
              New places, unexpected moments
              and things worth remembering.
            </p>
          </aside>

          <span className={styles.handwriting}>
            On the road.
          </span>

        </section>

      </div>

    </main>
  );
}

