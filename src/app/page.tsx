import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <div className={styles.badge}>Next Generation Proposal Agent</div>
        <h1 className={styles.title}>
          Transform requirements into <span className={styles.gradientText}>Professional SOWs</span>
        </h1>
        <p className={styles.subtitle}>
          Accelerate your Topcoder delivery lifecycle with AI-powered requirement analysis, solution planning, and challenge breakdown.
        </p>
        <div className={styles.ctaGroup}>
          <button className={styles.primaryBtn}>Get Started</button>
          <button className={styles.secondaryBtn}>Learn More</button>
        </div>
      </div>
    </main>
  );
}
