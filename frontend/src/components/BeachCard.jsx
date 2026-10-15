import { useNavigate } from "react-router-dom";

function BeachCard({ id, name, location, description, image }) {
  const navigate = useNavigate();

  return (
    <div
      className="beach-card"
      style={{ cursor: "pointer" }}
      onClick={() => navigate(`/beach/${id}`)}
    >

      <img
        src={image || "/beaches/default_beach.webp"}
        alt={name}
        onError={(e) => {
          e.currentTarget.src = "/beaches/default_beach.webp";
        }}
      />

      <div className="beach-card-content">

        <p className="location">📍 {location}</p>

        <h3>{name}</h3>

        <p>{description}</p>

        <button onClick={() => navigate(`/beach/${id}`)}>
          View Beach →
        </button>

      </div>

    </div>
  );
}

export default BeachCard;