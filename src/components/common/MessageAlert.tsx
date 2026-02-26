'use client';

import styles from '@/styles/components.module.css';

interface ErrorMessageProps {
  message: string;
  onClose?: () => void;
}

export const ErrorMessage = ({ message, onClose }: ErrorMessageProps) => {
  return (
    <div className={styles.errorMessage}>
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className={styles.closeBtn}>
          ×
        </button>
      )}
    </div>
  );
};

interface SuccessMessageProps {
  message: string;
  onClose?: () => void;
}

export const SuccessMessage = ({ message, onClose }: SuccessMessageProps) => {
  return (
    <div className={styles.successMessage}>
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className={styles.closeBtn}>
          ×
        </button>
      )}
    </div>
  );
};
