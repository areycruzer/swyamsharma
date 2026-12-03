import styles from "./profile-banner.module.css";

export function ProfileBanner() {
  return (
    <div className={styles.waveStage}>
      <iframe
        className={styles.animation}
        src="/header-animation/index.html"
        title="Naruto vs. Sasuke header animation and sound control"
      />
    </div>
  );
}
