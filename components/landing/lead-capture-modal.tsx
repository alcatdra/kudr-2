"use client";

import { useEffect } from "react";
import styles from "./lead-capture-modal.module.css";

type LeadCaptureModalProps = {
  open: boolean;
  onClose: () => void;
};

export function LeadCaptureModal({ open, onClose }: LeadCaptureModalProps) {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose, open]);

  if (!open) {
    return null;
  }

  return (
    <div
      aria-hidden={!open}
      className={styles.backdrop}
      onClick={onClose}
      role="presentation"
    >
      <div
        aria-labelledby="lead-modal-title"
        aria-modal="true"
        className={`${styles.dialog} surface-card fade-up`}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className={styles.header}>
          <span className="eyebrow">Заглушка формы</span>
          <button
            aria-label="Закрыть окно"
            className={styles.closeButton}
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </div>
        <h2 className={styles.title} id="lead-modal-title">
          Форма записи появится здесь
        </h2>
        <p className={styles.description}>
          Кнопка уже подключена к popup-логике. На следующем этапе сюда можно
          добавить полноценную форму записи на пробное занятие или лид-магнит.
        </p>
        <div className={styles.fields}>
          <div className={styles.field}>
            <span>Имя родителя</span>
            <div className={styles.fieldPlaceholder} />
          </div>
          <div className={styles.field}>
            <span>Телефон</span>
            <div className={styles.fieldPlaceholder} />
          </div>
          <div className={styles.field}>
            <span>Возраст ребёнка</span>
            <div className={styles.fieldPlaceholder} />
          </div>
        </div>
        <button className="primary-button" onClick={onClose} type="button">
          Понятно
        </button>
      </div>
    </div>
  );
}
