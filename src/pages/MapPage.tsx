import Map, {
  Source,
  Layer,
  Popup,
} from "react-map-gl/maplibre";
import type { Ingatlan } from "../types/ingatlan";
import { getIngatlanok } from "../services/api";
import "maplibre-gl/dist/maplibre-gl.css";

import type { CircleLayerSpecification } from "maplibre-gl";
import {
  useEffect,
  useState,
  useCallback,
} from "react";

import {
  COLORS,
  CATEGORIES,
} from "../types/ingatlan";

function MapPage() {
  const [ingatlanok, setIngatlanok] = useState<
    Ingatlan[]
  >([]);
  const [selectedProperty, setSelectedProperty] =
    useState<Ingatlan | null>(null);
  const [popupCoords, setPopupCoords] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  useEffect(() => {
    const fetchIngatlanok = async () => {
      try {
        const data = await getIngatlanok();
        setIngatlanok(data);
      } catch (error) {
        console.error(
          "Failed to fetch properties:",
          error,
        );
      }
    };
    fetchIngatlanok();
  }, []);

  const geojson: GeoJSON.FeatureCollection = {
    type: "FeatureCollection",
    features: ingatlanok.map((ingatlan) => ({
      type: "Feature",
      geometry: {
        type: "Point",
        coordinates: [
          parseFloat(
            ingatlan.latlong.split(",")[1],
          ),
          parseFloat(
            ingatlan.latlong.split(",")[0],
          ),
        ],
      },
      properties: {
        id: ingatlan.id,
        title: ingatlan.description || "N/A",
        categoryId: ingatlan.categoryId,
        area: ingatlan.area,
        rooms: ingatlan.rooms,
        freeofcharge: ingatlan.freeofcharge,
      },
    })),
  };

  const layerStyle: CircleLayerSpecification = {
    id: "ingatlanok-layer",
    type: "circle",
    source: "ingatlanok",
    paint: {
      "circle-radius": 10,
      "circle-color": [
        "match",
        ["get", "categoryId"],
        1,
        "#e74c3c", // Ház - red
        2,
        "#3498db", // Lakás - blue
        3,
        "#2ecc71", // Építési telek - green
        4,
        "#9b59b6", // Garázs - purple
        5,
        "#f39c12", // Mezőgazdasági terület - orange
        6,
        "#1abc9c", // Ipari ingatlan - teal
        "#007cbf", // default
      ],
      "circle-stroke-width": 2,
      "circle-stroke-color": "#fff",
      "circle-opacity": 0.9,
    },
  };

  const handleMapClick = useCallback(
    (event: maplibregl.MapLayerMouseEvent) => {
      const features = event.features;
      if (features && features.length > 0) {
        const feature = features[0];
        const propertyId = feature.properties?.id;
        const property = ingatlanok.find(
          (i) => i.id === propertyId,
        );
        if (property) {
          const [lat, lng] = property.latlong
            .split(",")
            .map(parseFloat);
          setSelectedProperty(property);
          setPopupCoords({ lat, lng });
        }
      }
    },
    [ingatlanok],
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
      }}
    >
      {/* Legend */}
      <div
        style={{
          position: "absolute",
          top: "80px",
          right: "20px",
          backgroundColor:
            "rgba(255, 255, 255, 0.95)",
          padding: "12px 16px",
          borderRadius: "8px",
          boxShadow:
            "0 2px 10px rgba(0,0,0,0.15)",
          zIndex: 1000,
          fontSize: "0.85rem",
        }}
      >
        <strong
          style={{
            marginBottom: "8px",
            display: "block",
          }}
        >
          Kategóriák
        </strong>
        {Object.entries(CATEGORIES).map(
          ([id, name]) => {
            return (
              <div
                key={id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: "4px",
                }}
              >
                <span
                  style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    backgroundColor: COLORS[id],
                    marginRight: "8px",
                    border: "1px solid #fff",
                    boxShadow:
                      "0 0 2px rgba(0,0,0,0.3)",
                  }}
                />
                {name}
              </div>
            );
          },
        )}
        <div
          style={{
            marginTop: "8px",
            paddingTop: "8px",
            borderTop: "1px solid #eee",
            color: "#666",
          }}
        >
          📍 {ingatlanok.length} ingatlan
        </div>
      </div>

      {/* Map Container */}
      <div
        style={{ flex: 1, position: "relative" }}
      >
        <Map
          initialViewState={{
            latitude: 47.49136,
            longitude: 19.0577,
            zoom: 11,
          }}
          style={{
            width: "100%",
            height: "100%",
          }}
          mapStyle="https://api.protomaps.com/styles/v5/light/en.json?key=d627e56b9f4c50ef"
          interactiveLayerIds={[
            "ingatlanok-layer",
          ]}
          onClick={handleMapClick}
          cursor="pointer"
        >
          <Source
            id="ingatlanok"
            type="geojson"
            data={geojson}
          >
            <Layer {...layerStyle} />
          </Source>

          {/* Popup for selected
 property */}
          {selectedProperty && popupCoords && (
            <Popup
              latitude={popupCoords.lat}
              longitude={popupCoords.lng}
              onClose={() => {
                setSelectedProperty(null);
                setPopupCoords(null);
              }}
              closeButton={true}
              closeOnClick={false}
              anchor="bottom"
              offset={15}
            >
              <div
                style={{
                  padding: "8px",
                  minWidth: "200px",
                }}
              >
                <h6
                  style={{
                    margin: "0 0 8px 0",
                    color: "#1e3c72",
                    borderBottom:
                      "1px solid #eee",
                    paddingBottom: "6px",
                  }}
                >
                  {CATEGORIES[
                    selectedProperty.categoryId
                  ] || "Egyéb"}
                </h6>
                {selectedProperty.description && (
                  <p
                    style={{
                      margin: "0 0 8px 0",
                      fontSize: "0.9rem",
                      color: "#555",
                    }}
                  >
                    {selectedProperty.description}
                  </p>
                )}
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: "#666",
                  }}
                >
                  <div>
                    📐 Terület:{" "}
                    {selectedProperty.area} m²
                  </div>
                  <div>
                    🚪 Szobák:{" "}
                    {selectedProperty.rooms}
                  </div>
                  <div>
                    🏢 Emeletek:{" "}
                    {selectedProperty.floors}
                  </div>
                  <div>
                    {selectedProperty.freeofcharge ===
                    1
                      ? "✅"
                      : "⚠️"}{" "}
                    {selectedProperty.freeofcharge ===
                    1
                      ? "Tehermentes"
                      : "Nem tehermentes"}
                  </div>
                </div>
                {selectedProperty.imageUrl && (
                  <img
                    src={
                      selectedProperty.imageUrl
                    }
                    alt="Ingatlan"
                    style={{
                      width: "100%",
                      height: "100px",
                      objectFit: "cover",
                      borderRadius: "4px",
                      marginTop: "8px",
                    }}
                  />
                )}
              </div>
            </Popup>
          )}
        </Map>
      </div>
    </div>
  );
}

export default MapPage;
