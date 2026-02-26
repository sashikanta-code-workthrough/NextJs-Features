'use client';

import Link from 'next/link';
import styles from '@/styles/navigation.module.css';

export const Navigation = () => {
  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          EmpMgmt
        </Link>
        <ul className={styles.navList}>
          <li>
            <Link href="/employees" className={styles.navLink}>
              Employees
            </Link>
          </li>
          <li>
            <Link href="/dashboard" className={styles.navLink}>
              Dashboard
            </Link>
          </li>
          <li>
            <Link href="/profile" className={styles.navLink}>
              Profile
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};
