import styles from "./profile-banner.module.css";

export function ProfileBanner() {
  return (
    <div className={styles.waveStage}>
      <iframe
        id="header-animation"
        className={styles.animation}
        src="/header-animation/index.html"
        title="Naruto vs. Sasuke header animation"
        aria-hidden="true"
        tabIndex={-1}
      />
    </div>
  );
}
