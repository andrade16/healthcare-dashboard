// Placeholder shape — align with the FastAPI Pydantic schemas once the backend exists.
export interface Patient {
  id: string;
  first_name: string;
  last_name: string;
  date_of_birth: string; // ISO date
  email: string | null;
  phone: string | null;
  created_at: string;
  updated_at: string;
}
