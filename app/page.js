import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.helloContainer}>
        <h1 className={styles.helloTitle}>Hello World!</h1>
        <p className={styles.helloText}>
          Selamat datang di aplikasi Next.js Anda
        </p>
        <p className={styles.subtitle}>
          Dibuat dengan Next.js dan Node.js
        </p>
        
        <div className={styles.menuButtons}>
          <Link href="/input-data" className={styles.menuButton}>
            📝 Form Input Data
          </Link>
        </div>
      </div>
    </main>
  );
}
