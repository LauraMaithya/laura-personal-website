import Image from "next/image";
import Link from "next/link";
import styles from "./about.module.css";

export default function About() {
  return (
    <main className={`page-container ${styles.about}`}>
      <div className={styles.composition}>

        <section className={styles.visual}>
          <div className={styles.pinkShape} aria-hidden="true" />

          <h1 className={styles.heading}>
            <span>Behind</span>
            <span>The Name</span>
          </h1>

          <div className={styles.portrait}>
            <Image
              src="/images/image1.jpeg"
              alt="Laura playfully blowing a kiss outdoors"
              fill
              sizes="(max-width: 900px) 80vw, 35vw"
              className={styles.portraitImage}
            />
          </div>

          <span className={styles.signature} aria-hidden="true">
            Laura.
          </span>
        </section>

        <section className={styles.details}>

          <div className={styles.introduction}>
            <span className={styles.accent} aria-hidden="true">
              {"///"}
            </span>

            <h2 className={styles.sectionLabel}>
              About me
            </h2>

            <p className={styles.lead}>
              A curious mind exploring the intersection of
              technology, research and the world around me.
            </p>

            <p className={styles.biography}>
              I have a background in Computer Science and a
              curiosity that extends beyond technology.
              I enjoy asking questions, exploring ideas,
              building meaningful solutions and discovering
              different ways of looking at the world.
            </p>

            <p className={styles.biography}>
              Outside of technology, I find inspiration
              in travel, adventure, new experiences and
              the little things that make life interesting.
            </p>
          </div>

          <div className={styles.background}>
            <h2 className={styles.sectionLabel}>
              Background
            </h2>

            <dl className={styles.facts}>
              <div className={styles.fact}>
                <dt>Education</dt>
                <dd>Computer Science</dd>
              </div>

              <div className={styles.fact}>
                <dt>Focus areas</dt>
                <dd>Technology, Data, Machine Learning, Research</dd>
              </div>

              <div className={styles.fact}>
                <dt>Interests</dt>
                <dd>Travel, Exploration, Learning</dd>
              </div>
            </dl>

            <Link href="/work" className={styles.action}>
              Explore my work
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

        </section>
      </div>
    </main>
  );
}

