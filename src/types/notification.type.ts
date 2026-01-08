export interface SendNotificationRequest {
  title: string;
  message: string;
  target_audience: string;
}

export interface SendNotificationResponse {
  message: string;
  notification_id: number;
}

export interface Package {
  id: number;
  name: string;
  price: string;
  description: string;
  features: Array<{ id: number; title: string }>;
  experience_limit: number;
  duration_in_days: number;
}

export interface PackagesResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Package[];
}