
import { useState } from "react";
import styles from "./Documents.module.css";

// Abhi documents ka sample data use kar rahe hain
const initialDocuments = [
  {
    id: 1,
    name: "PAN Card",
    type: "Identity",
    uploadedBy: "Rahul Sharma",
    date: "03 Dec 2026",
    status: "Approved",
  },
  {
    id: 2,
    name: "Salary Slip",
    type: "Financial",
    uploadedBy: "Priya Verma",
    date: "03 Dec 2026",
    status: "Pending",
  },
  {
    id: 3,
    name: "Aadhaar Card",
    type: "Identity",
    uploadedBy: "Amit Kumar",
    date: "02 Dec 2026",
    status: "Rejected",
  },
  {
    id: 4,
    name: "Bank Statement",
    type: "Financial",
    uploadedBy: "Neha Singh",
    date: "02 Dec 2026",
    status: "Approved",
  },
  {
    id: 5,
    name: "Passport",
    type: "Identity",
    uploadedBy: "Rohit Gupta",
    date: "01 Dec 2026",
    status: "Pending",
  },
  {
    id: 6,
    name: "Tax Return",
    type: "Tax",
    uploadedBy: "Rahul Sharma",
    date: "01 Dec 2026",
    status: "Approved",
  },
];

function Documents() {
  // Documents ki list state mein store karna
  const [documents] = useState(initialDocuments);

  // Search box ki value
  const [search, setSearch] = useState("");

  // Selected status filter
  const [selectedStatus, setSelectedStatus] = useState("All");

  // Ye decide karega ki popup open hai ya close
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Ismein us document ka data store hoga jise hum dekhna chahte hain
  const [selectedDocument, setSelectedDocument] = useState(null);

  // Total approved documents count
  const approvedCount = documents.filter(
    (doc) => doc.status === "Approved"
  ).length;

  // Total pending documents count
  const pendingCount = documents.filter(
    (doc) => doc.status === "Pending"
  ).length;

  // Total rejected documents count
  const rejectedCount = documents.filter(
    (doc) => doc.status === "Rejected"
  ).length;

  // Search aur status ke according documents filter karna
  const filteredDocuments = documents.filter((doc) => {
    // Document name aur uploader ke according search
    const matchesSearch =
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.uploadedBy.toLowerCase().includes(search.toLowerCase());

    // Selected status ke according filter
    const matchesStatus =
      selectedStatus === "All" ||
      doc.status === selectedStatus;

    // Dono conditions true honi chahiye
    return matchesSearch && matchesStatus;
  });

  // Status ke according CSS class return karna
  const getStatusClass = (status) => {
    if (status === "Approved") {
      return styles.approved;
    }

    if (status === "Pending") {
      return styles.pending;
    }

    return styles.rejected;
  };

  // Selected document ka popup open karne ke liye
const handleView = (document) => {
  // Click kiye gaye document ka data store karna
  setSelectedDocument(document);

  // Popup open karna
  setIsModalOpen(true);
};

// Popup close karne ke liye
const handleCloseModal = () => {
  // Popup hide karna
  setIsModalOpen(false);

  // Selected document ka data clear karna
  setSelectedDocument(null);
};

  return (
    <div className={styles.documentsPage}>
      {/* Page heading */}
      <div className={styles.pageHeader}>
        <div>
          <h1>Documents Management</h1>
          <p>Manage and review company documents.</p>
        </div>
      </div>

      {/* Documents statistics */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <p>Total Documents</p>
          <h2>{documents.length}</h2>
        </div>

        <div className={styles.statCard}>
          <p>Approved</p>
          <h2>{approvedCount}</h2>
        </div>

        <div className={styles.statCard}>
          <p>Pending</p>
          <h2>{pendingCount}</h2>
        </div>

        <div className={styles.statCard}>
          <p>Rejected</p>
          <h2>{rejectedCount}</h2>
        </div>
      </div>

      {/* Documents table container */}
      <div className={styles.tableContainer}>
        <div className={styles.tableHeader}>
          <h2>All Documents</h2>

          {/* Search aur status filter */}
          <div className={styles.filters}>
            <input
              type="text"
              placeholder="Search documents..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className={styles.searchInput}
            />

            <select
              value={selectedStatus}
              onChange={(event) =>
                setSelectedStatus(event.target.value)
              }
              className={styles.statusFilter}
            >
              <option value="All">All Statuses</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Documents table */}
        <div className={styles.tableWrapper}>
          <table className={styles.documentsTable}>
            <thead>
              <tr>
                <th>Document Name</th>
                <th>Type</th>
                <th>Uploaded By</th>
                <th>Upload Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredDocuments.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.name}</td>
                  <td>{doc.type}</td>
                  <td>{doc.uploadedBy}</td>
                  <td>{doc.date}</td>

                  <td>
                    <span className={getStatusClass(doc.status)}>
                      {doc.status}
                    </span>
                  </td>

                  <td>
                    {/* <button className={styles.viewButton}>
                      View
                    </button> */}

                    {/* Is button par click karne se selected document ka popup open hoga */}
                    <button
                      className={styles.viewButton}
                      onClick={() => handleView(doc)}
                    >
                        View
                    </button>
                  </td>
                </tr>
              ))}

              {/* Matching document na milne par */}
              {filteredDocuments.length === 0 && (
                <tr>
                  <td colSpan="6" className={styles.noResults}>
                    No documents found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {/* Popup tabhi render hoga jab isModalOpen true hoga */}
{isModalOpen && selectedDocument && (
  <div className={styles.modalOverlay}>

    {/* Popup ka main white box */}
    <div className={styles.modal}>

      {/* Popup heading aur close button */}
      <div className={styles.modalHeader}>
        <h2>Document Details</h2>

        <button
          type="button"
          className={styles.closeButton}
          onClick={handleCloseModal}
        >
          ×
        </button>
      </div>

      {/* Selected document ki details */}
      <div className={styles.documentDetails}>

        <div className={styles.detailRow}>
          <span>Document Name</span>
          <strong>{selectedDocument.name}</strong>
        </div>

        <div className={styles.detailRow}>
          <span>Document Type</span>
          <strong>{selectedDocument.type}</strong>
        </div>

        <div className={styles.detailRow}>
          <span>Uploaded By</span>
          <strong>{selectedDocument.uploadedBy}</strong>
        </div>

        <div className={styles.detailRow}>
          <span>Upload Date</span>
          <strong>{selectedDocument.date}</strong>
        </div>

        <div className={styles.detailRow}>
          <span>Status</span>

          <span className={getStatusClass(selectedDocument.status)}>
            {selectedDocument.status}
          </span>
        </div>

      </div>

      {/* Popup ka bottom section */}
      <div className={styles.modalFooter}>
        <button
          type="button"
          className={styles.closeModalButton}
          onClick={handleCloseModal}
        >
          Close
        </button>
      </div>

    </div>
  </div>
)}
    </div>
  );
}

export default Documents;
