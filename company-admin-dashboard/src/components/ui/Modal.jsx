
// import styles from "./Modal.module.css";

// // function Modal({ isOpen, onClose, title, children }) {

// //   // Agar modal open nahi hai to kuch render nahi hoga
// //   if (!isOpen) {
// //     return null;
// //   }

// //   return (
// //     <div
// //       className={styles.overlay}
// //       onClick={onClose}
// //     >
// //       <div
// //         className={styles.modal}
// //         role="dialog"
// //         aria-modal="true"
// //         onClick={(event) => event.stopPropagation()}
// //       >

// //         {/* Modal ka header */}
// //         <div className={styles.header}>
// //           <h2>{title}</h2>

// //           <button
// //             type="button"
// //             className={styles.closeButton}
// //             onClick={onClose}
// //           >
// //             ×
// //           </button>
// //         </div>

// //         {/* Modal ka main content */}
// //         <div className={styles.body}>
// //           {children}
// //         </div>

// //       </div>
// //     </div>
// //   );
// // }

// // export default Modal;



// function Modal({ isOpen, onClose, title, children }) {
//   // Agar modal open nahi hai to kuch render nahi hoga
//   if (!isOpen) {
//     return null;
//   }

//   return (
//     <>
//       {/* Background overlay: ab is par click karne se modal close nahi hoga */}
//       <div className="modalOverlay">
        
//         {/* Actual popup */}
//         <div className="modal">

//           {/* Popup header */}
//           <div className="modalHeader">
//             <h2>{title}</h2>

//             {/* Sirf cross button se popup close hoga */}
//             <button
//               type="button"
//               className="closeButton"
//               onClick={onClose}
//             >
//               ×
//             </button>
//           </div>

//           {/* Popup ka content */}
//           <div className="modalBody">
//             {children}
//           </div>

//         </div>
//       </div>
//     </>
//   );
// }

// export default Modal;



import styles from "./Modal.module.css";

function Modal({ isOpen, onClose, title, children,  height = "auto", maxHeight = "90vh" }) {
  // Modal band hai to render nahi hoga
  if (!isOpen) {
    return null;
  }

  return (
    <div className={styles.modalOverlay}>
      
      {/* Actual popup */}
      <div className={styles.modal} style={{ height, maxHeight }}>

        {/* Popup header */}
        <div className={styles.modalHeader}>
          <h2>{title}</h2>

          {/* Cross button */}
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {/* Popup content */}
        <div className={styles.modalBody}>
          {children}
        </div>

      </div>
    </div>
  );
}

export default Modal;
