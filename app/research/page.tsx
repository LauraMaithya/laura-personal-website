import Image from "next/image";
import styles from "./research.module.css";

const notes = [
  {
    title: "Flood Risk Prediction in Kenya",
    description:
      "Machine learning for environmental risk prediction and early warning.",
    content:
      "My capstone explored how environmental observations and historical flood records could support county-level flood-risk classification in Kenya using Random Forest.",
  },
  {
    title: "Environmental Data in Disaster Management",
    description:
      "Exploring the role of open data in disaster preparedness.",
    content:
      "An area I am interested in exploring further is how accessible environmental data can improve our understanding of natural hazards and support better decisions.",
  },
  {
    title: "Notes on Data, People and Places",
    description:
      "Reflections on technology, communities and real-world impact.",
    content:
      "A space to explore the relationship between technological innovation, human experiences and the places we inhabit.",
  },
];

export default function Research() {
  return (
    <main className={`page-container ${styles.research}`}>

      <section className={styles.hero}>

        <div className={styles.titleBlock}>
          <h1 className={styles.heading}>
            <span>Field</span>
            <span>Notes</span>
          </h1>

          <span className={styles.underline} aria-hidden="true" />
        </div>

        <div className={styles.introduction}>
          <span className={styles.accent} aria-hidden="true">
            {"///"}
          </span>

          <h2 className={styles.subtitle}>
            Research, ideas and explorations.
          </h2>

          <p>
            A space for the questions I am exploring,
            the work I am developing and the ideas that
            shape how I think about technology, people
            and the world around me.
          </p>
        </div>

        <div className={styles.collage}>
          <div className={styles.paperBackground} aria-hidden="true" />

          <div className={styles.notebook}>
  <span className={styles.tape} aria-hidden="true" />

  <div className={styles.photo}>
    <Image
      src="/images/image4.jpeg"
      alt="Laura smiling playfully through her curls"
      fill
      sizes="(max-width: 900px) 80vw, 30vw"
      className={styles.photoImage}
    />
  </div>

  <span className={styles.photoCaption}>
    Stay curious.
  </span>
</div>
        </div>

      </section>

      <section className={styles.notes} aria-label="Research topics">

        {notes.map((note) => (
          <article key={note.title} className={styles.note}>

            <span className={styles.noteAccent} aria-hidden="true">
              {"///"}
            </span>

            <h2>{note.title}</h2>

            <p className={styles.description}>
              {note.description}
            </p>

            <details className={styles.details}>
              <summary>Read field note</summary>
              <p>{note.content}</p>
            </details>

          </article>
        ))}

      </section>

      <div className={styles.footer}>
        <span>Ongoing explorations...</span>
      </div>

    </main>
  );
}


