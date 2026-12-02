function DocumentCard({ name, status, type }) {

    return (
        <div>

            <h2>{name}</h2>

            <p>Status: {status}</p>

            <p>Type: {type}</p>

        </div>
    );

}

export default DocumentCard;