export interface Ingatlan {
  id: number;
  categoryId: number;
  sellerId: number;
  description: string | null;
  createAt: string;
  freeofcharge: number;
  imageUrl: string;
  area: number;
  rooms: number;
  floors: number;
  latlong: string;
}

export interface IngatlanCreate {
  categoryId: number;
  sellerId?: number;
  description?: string | null;
  createAt?: string;
  freeofcharge: number;
  imageUrl: string;
  area: number;
  rooms: number;
  floors: number;
  latlong?: string;
}

// Alias for API service
export type CreateIngatlanDto = IngatlanCreate;

export const CATEGORIES: Record<number, string> =
  {
    1: "Ház",
    2: "Lakás",
    3: "Építési telek",
    4: "Garázs",
    5: "Mezőgazdasági terület",
    6: "Ipari ingatlan",
  };
export const COLORS: Record<string, string> = {
  "1": "#e74c3c",
  "2": "#3498db",
  "3": "#2ecc71",
  "4": "#9b59b6",
  "5": "#f39c12",
  "6": "#1abc9c",
};
