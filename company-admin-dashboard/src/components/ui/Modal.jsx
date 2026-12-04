
import styles from "./Modal.module.css";

function Modal({ isOpen, onClose, title, children }) {

  // Agar modal open nahi hai to kuch render nahi hoga
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
      >

        {/* Modal ka header */}
        <div className={styles.header}>
          <h2>{title}</h2>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {/* Modal ka main content */}
        <div className={styles.body}>
          {children}
        </div>

      </div>
    </div>
  );
}

export default Modal;
