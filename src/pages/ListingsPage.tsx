import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  getIngatlanok,
  deleteIngatlan,
} from "../services/api";
import type { Ingatlan } from "../types/ingatlan";
import { PropertyCard } from "../components/PropertyCard";

function ListingsPage() {
  const [ingatlanok, setIngatlanok] = useState<
    Ingatlan[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<
    string | null
  >(null);

  const fetchIngatlanok = async () => {
    try {
      setLoading(true);
      const data = await getIngatlanok();
      setIngatlanok(data);
      setError(null);
    } catch (err) {
      setError(
        "Hiba történt az ingatlanok betöltése közben.",
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIngatlanok();
  }, []);

  const handleDelete = async (id: number) => {
    if (
      window.confirm(
        "Biztosan törölni szeretné ezt az ingatlant?",
      )
    ) {
      try {
        await deleteIngatlan(id);
        setIngatlanok(
          ingatlanok.filter((i) => i.id !== id),
        );
      } catch (err) {
        setError(
          "Hiba történt az ingatlan törlése közben.",
        );
        console.error(err);
      }
    }
  };

  return (
    <div className="container py-4">
      <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4 rounded">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            Á.L.B. Ingatlanügynökség
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className="collapse navbar-collapse"
            id="navbarNav"
          >
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link
                  className="nav-link active"
                  to="/listings"
                >
                  Kínálat
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/new"
                >
                  Új hirdetés
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <h2 className="mb-4 text-center">
        Kínálatunk
      </h2>

      {error && (
        <div
          className="alert alert-danger alert-dismissible"
          role="alert"
        >
          <strong>{error}</strong>
          <button
            type="button"
            className="btn-close"
            onClick={() => setError(null)}
          ></button>
        </div>
      )}

      {loading ? (
        <div className="text-center">
          <div
            className="spinner-border text-primary"
            role="status"
          >
            <span className="visually-hidden">
              Betöltés...
            </span>
          </div>
        </div>
      ) : ingatlanok.length === 0 ? (
        <div className="alert alert-info text-center">
          Jelenleg nincs elérhető ingatlan a
          kínálatunkban.
          <br />
          <Link
            to="/new"
            className="btn btn-primary mt-3"
          >
            Hirdessen nálunk!
          </Link>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {ingatlanok.map((ingatlan) => (
            <div
              className="col"
              key={ingatlan.id}
            >
              <PropertyCard
                ingatlan={ingatlan}
                onDelete={handleDelete}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ListingsPage;
