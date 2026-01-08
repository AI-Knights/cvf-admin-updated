// export type RequestStatus = "PENDING" | "APPROVED" | "REJECTED" ;

export interface ConciergeRequest {
  id: number;
  name?: string;
  email: string;
  package?: string;
  phone_number: string;
  request_date: string;
  status?: string | null;
  special_note?: string;
}

export interface ConciergeListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: ConciergeRequest[];
}