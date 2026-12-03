import styles from "./profile-banner.module.css";

export function ProfileBanner() {
  return (
    <div className={styles.waveStage}>
      <iframe
        className={styles.animation}
        src="/header-animation/index.html"
        title="Naruto vs. Sasuke header animation and sound control"
      />
      <a
        className={styles.source}
        href="https://scratch.mit.edu/projects/407197772/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Animation by Sasuke_MESS10
      </a>
    </div>
  );
}
