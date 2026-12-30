import Image from "next/image";
import styles from "./contact.module.css";

const email = "";
const linkedIn = "";
const github = "https://github.com/LauraMaithya";

export default function Contact() {
  return (
    <main className={`page-container ${styles.contact}`}>

      <div className={styles.composition}>

        <section className={styles.introduction}>

          <div className={styles.titleBlock}>
            <div className={styles.pinkShape} aria-hidden="true" />

            <h1 className={styles.heading}>
              <span>Let&apos;s</span>
              <span>Connect</span>
            </h1>
          </div>

          <p className={styles.message}>
            Have a question, an opportunity or an idea
            worth exploring together?
          </p>

          <p className={styles.invitation}>
            I&apos;d love to hear from you.
          </p>

          <div className={styles.links}>

            {email && (
              <a href={`mailto:${email}`} className={styles.link}>
                <span>Email</span>
                <strong>{email}</strong>
                <span aria-hidden="true">↗</span>
              </a>
            )}

            {linkedIn && (
              <a
                href={linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                <span>LinkedIn</span>
                <strong>Connect with me</strong>
                <span aria-hidden="true">↗</span>
              </a>
            )}

            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              <span>GitHub</span>
              <strong>@LauraMaithya</strong>
              <span aria-hidden="true">↗</span>
            </a>

          </div>

        </section>

        <section className={styles.visual} aria-label="Personal photograph">

          <div className={styles.photoBackground} aria-hidden="true" />

          <figure className={styles.portrait}>

            <span className={styles.tape} aria-hidden="true" />

            <div className={styles.imageContainer}>
              <Image
                src="/images/image2.jpeg"
                alt="Laura playfully hugging a teddy bear"
                fill
                sizes="(max-width: 900px) 80vw, 35vw"
                className={styles.image}
              />
            </div>

            <figcaption>Beyond the serious stuff.</figcaption>

          </figure>

          <span className={styles.signature}>
            Say hello!
          </span>

        </section>

      </div>

    </main>
  );
}

