import { X } from "lucide-react";
import styles from "./Modal.module.css";

export function Modal() {
  return (
    <div className={styles.backdrop}>
      <div className={styles.modal} role="dialog" aria-modal="true">
        <button
          type="button"
          className={styles.closeButton}
          aria-label="Close modal"
          autoFocus
        >
          <X size={24} />
        </button>
        {/* children */}
      </div>
    </div>
  );
}
