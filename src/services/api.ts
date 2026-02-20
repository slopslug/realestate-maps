import type {
  Ingatlan,
  IngatlanCreate,
} from "../types/ingatlan";

// Get all properties
export async function getIngatlanok(): Promise<
  Ingatlan[]
> {
  const response = await fetch("/api/ingatlan", {
    method: "GET",
    // set cors header
    //
  });
  if (!response.ok) {
    throw new Error("Failed to fetch properties");
  }
  return response.json();
}

// Get a single property by ID
export async function getIngatlan(
  id: number,
): Promise<Ingatlan> {
  const response = await fetch(
    `/api/ingatlan/${id}`,
  );
  if (!response.ok) {
    throw new Error("Failed to fetch property");
  }
  return response.json();
}

// Create a new property
export async function createIngatlan(
  data: IngatlanCreate,
): Promise<Ingatlan> {
  const response = await fetch("/api/ingatlan", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Failed to create property");
  }
  return response.json();
}

// Delete a property by ID
export async function deleteIngatlan(
  id: number,
): Promise<void> {
  const response = await fetch(
    `/api/ingatlan/${id}`,
    {
      method: "DELETE",
    },
  );
  if (!response.ok) {
    throw new Error("Failed to delete property");
  }
}
