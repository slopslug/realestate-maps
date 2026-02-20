import type { Ingatlan } from "../types/ingatlan";

interface PropertyCardProps {
  ingatlan: Ingatlan;
  onDelete: (id: number) => void;
}

const categoryNames: Record<number, string> = {
  1: "Ház",
  2: "Lakás",
  3: "Építési telek",
  4: "Garázs",
  5: "Mezőgazdasági terület",
  6: "Ipari ingatlan",
};

export function PropertyCard({
  ingatlan,
  onDelete,
}: PropertyCardProps) {
  const categoryName =
    categoryNames[ingatlan.categoryId] || "Egyéb";

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("hu-HU");
  };

  return (
    <div className="card h-100">
      <div className="card-header bg-primary">
        <h5 className="mb-0">{categoryName}</h5>
      </div>
      {ingatlan.imageUrl && (
        <img
          src={ingatlan.imageUrl}
          className="card-img-top"
          alt={categoryName}
          style={{
            maxHeight: "200px",
            objectFit: "cover",
          }}
        />
      )}
      <div className="card-body">
        {ingatlan.description && (
          <p className="card-text">
            {ingatlan.description}
          </p>
        )}
        <ul className="list-unstyled mb-2">
          <li>
            <strong>Terület:</strong>{" "}
            {ingatlan.area} m²
          </li>
          <li>
            <strong>Szobák:</strong>{" "}
            {ingatlan.rooms}
          </li>
          <li>
            <strong>Emeletek:</strong>{" "}
            {ingatlan.floors}
          </li>
        </ul>
        <p className="card-text">
          <small className="text-muted">
            Hirdetés dátuma:{" "}
            {formatDate(ingatlan.createAt)}
          </small>
        </p>
        <p className="card-text">
          <span
            className={`badge ${ingatlan.freeofcharge === 1 ? "bg-success" : "bg-warning"}`}
          >
            {ingatlan.freeofcharge === 1
              ? "Tehermentes"
              : "Nem tehermentes"}
          </span>
        </p>
      </div>
      <div className="card-footer">
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(ingatlan.id)}
        >
          Törlés
        </button>
      </div>
    </div>
  );
}
