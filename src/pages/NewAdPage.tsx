import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { createIngatlan } from "../services/api";
import type { IngatlanCreate } from "../types/ingatlan";

const categories = [
  { value: 0, label: "Kérem válasszon" },
  { value: 1, label: "Ház" },
  { value: 2, label: "Lakás" },
  { value: 3, label: "Építési telek" },
  { value: 4, label: "Garázs" },
  { value: 5, label: "Mezőgazdasági terület" },
  { value: 6, label: "Ipari ingatlan" },
];

export default function NewAdPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<
    string | null
  >(null);
  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [formData, setFormData] =
    useState<IngatlanCreate>({
      categoryId: 0,
      description: "",
      freeofcharge: 1,
      imageUrl: "",
      area: 0,
      rooms: 1,
      floors: 0,
    });

  const handleChange = (
    e: React.ChangeEvent<
      | HTMLInputElement
      | HTMLSelectElement
      | HTMLTextAreaElement
    >,
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      const checked = (
        e.target as HTMLInputElement
      ).checked;
      setFormData((prev) => ({
        ...prev,
        [name]: checked ? 1 : 0,
      }));
    } else if (
      name === "categoryId" ||
      name === "area" ||
      name === "rooms" ||
      name === "floors"
    ) {
      setFormData((prev) => ({
        ...prev,
        [name]: parseInt(value, 10) || 0,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (formData.categoryId === 0) {
      setError("Kérjük válasszon kategóriát!");
      return;
    }

    if (formData.area <= 0) {
      setError(
        "Kérjük adja meg az ingatlan területét!",
      );
      return;
    }

    setIsSubmitting(true);

    try {
      await createIngatlan(formData);
      navigate("/listings");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Hiba történt a hirdetés létrehozásakor",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const dismissError = () => {
    setError(null);
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-center">
        Új hirdetés elküldése
      </h2>
      <div className="row">
        <div className="offset-lg-3 offset-md-2 col-lg-6 col-md-8 col-12">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label
                htmlFor="category"
                className="form-label"
              >
                Ingatlan kategóriája
              </label>
              <select
                className="form-select"
                name="categoryId"
                id="category"
                value={formData.categoryId}
                onChange={handleChange}
              >
                {categories.map((cat) => (
                  <option
                    key={cat.value}
                    value={cat.value}
                  >
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label
                htmlFor="area"
                className="form-label"
              >
                Terület (m²)
              </label>
              <input
                type="number"
                className="form-control"
                name="area"
                id="area"
                min="1"
                value={formData.area || ""}
                onChange={handleChange}
              />
            </div>

            <div className="row mb-3">
              <div className="col-6">
                <label
                  htmlFor="rooms"
                  className="form-label"
                >
                  Szobák száma
                </label>
                <input
                  type="number"
                  className="form-control"
                  name="rooms"
                  id="rooms"
                  min="0"
                  value={formData.rooms}
                  onChange={handleChange}
                />
              </div>
              <div className="col-6">
                <label
                  htmlFor="floors"
                  className="form-label"
                >
                  Emeletek száma
                </label>
                <input
                  type="number"
                  className="form-control"
                  name="floors"
                  id="floors"
                  min="0"
                  value={formData.floors}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mb-3">
              <label
                htmlFor="description"
                className="form-label"
              >
                Ingatlan leírása
              </label>
              <textarea
                className="form-control"
                name="description"
                id="description"
                rows={3}
                value={formData.description || ""}
                onChange={handleChange}
              />
            </div>

            <div className="form-check mb-3">
              <input
                className="form-check-input"
                type="checkbox"
                name="freeofcharge"
                id="freeofcharge"
                checked={
                  formData.freeofcharge === 1
                }
                onChange={handleChange}
              />
              <label
                className="form-check-label"
                htmlFor="freeofcharge"
              >
                Tehermentes ingatlan
              </label>
            </div>

            <div className="mb-3">
              <label
                htmlFor="imageUrl"
                className="form-label"
              >
                Fénykép az ingatlanról (URL)
              </label>
              <input
                type="url"
                className="form-control"
                name="imageUrl"
                id="imageUrl"
                placeholder="https://example.com/image.jpg"
                value={formData.imageUrl}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3 text-center">
              <button
                type="submit"
                className="btn btn-primary px-5"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Küldés..."
                  : "Küldés"}
              </button>
            </div>
          </form>

          {error && (
            <div
              className="alert alert-danger alert-dismissible"
              role="alert"
            >
              <strong>{error}</strong>
              <button
                type="button"
                className="btn-close"
                onClick={dismissError}
                aria-label="Close"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
