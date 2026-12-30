import styles from "./work.module.css";

const work = [
  {
    title: "Flood Monitoring Platform",
    description:
      "A web-based platform for monitoring environmental conditions and predicting flood risk in Kenya.",
    technologies: "Django / PostgreSQL / Python",
    visual: "risk",
  },
  {
    title: "County Risk Analytics",
    description:
      "An interactive dashboard for exploring historical observations and predicted flood risk at county level.",
    technologies: "Data Visualisation / Mapping",
    visual: "analytics",
  },
  {
    title: "Data & Machine Learning",
    description:
      "A multi-source environmental data pipeline and Random Forest classification model for flood-risk prediction.",
    technologies: "Python / Random Forest / ETL",
    visual: "model",
  },
];

export default function Work() {
  return (
    <main className={`page-container ${styles.work}`}>

      <section className={styles.hero}>
        <div className={styles.titleBlock}>
          <div className={styles.pinkShape} aria-hidden="true" />

          <h1 className={styles.heading}>
            <span>Selected</span>
            <span>Work</span>
          </h1>
        </div>

        <div className={styles.introduction}>
          <span className={styles.accent} aria-hidden="true">
            {"///"}
          </span>

          <p>
            A collection of work that reflects my curiosity,
            technical skills and interest in building
            meaningful solutions.
          </p>
        </div>
      </section>

      <section aria-label="Featured capstone project">

        <div className={styles.projectHeader}>
          <p>Featured project — Flood Risk in Kenya</p>

          <a
            href="https://github.com/LauraMaithya/Kenya-flood-risk-platform"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.projectLink}
          >
            View repository
            <span aria-hidden="true"> ↗</span>
          </a>
        </div>

        <div className={styles.projects}>

          {work.map((item) => (
            <article key={item.title} className={styles.card}>

              <div className={`${styles.visual} ${styles[item.visual]}`}>

                {item.visual === "risk" && (
                  <div className={styles.riskLevels}>
                    <span>Low</span>
                    <span>Medium</span>
                    <span>High</span>
                  </div>
                )}

                {item.visual === "analytics" && (
                  <div className={styles.period}>
                    <strong>2010—2025</strong>
                    <span>Historical data period</span>
                  </div>
                )}

                {item.visual === "model" && (
                  <div className={styles.pipeline}>
                    <span>Data</span>
                    <span aria-hidden="true">↓</span>
                    <span>Model</span>
                    <span aria-hidden="true">↓</span>
                    <span>Prediction</span>
                  </div>
                )}

              </div>

              <div className={styles.cardContent}>
                <span className={styles.cardAccent} aria-hidden="true">
                  {"///"}
                </span>

                <h2>{item.title}</h2>

                <p className={styles.description}>
                  {item.description}
                </p>

                <p className={styles.technologies}>
                  {item.technologies}
                </p>
              </div>

            </article>
          ))}
        </div>
      </section>

    </main>
  );
}

