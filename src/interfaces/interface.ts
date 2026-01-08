import { IconBaseProps } from "react-icons";

export interface IOverviewCard {
  title: string | undefined;
  price: string | undefined | number;
  icon: React.ReactElement<IconBaseProps>;
}

export interface Package {
  id?: number;
  name: string;
  price: string | number;
  description: string;
  features: PackageFeature[];
  experience_limit?: number;
  duration_in_days?: number;
}


export interface Subscription {
  id: number;
  package: Package;
  start_date: string; 
  end_date: string;
  status: boolean
}

export interface ExperienceStatus {
  experience_limit: number;
  experiences_used: number;
  experiences_left: number;
}

export interface PersonalProfile {
  id: number;
  name: string | null;
  age: number | null;
  gender: string | null;
  accessibility_needs: string | null;
  smoking_status: string | null;
  favorite_color: string | null;
  hobbies: string[];
  favorite_cuisines: string[];
  favorite_desserts: string[];
  entertainment_preferences: string[];
  subscription: Subscription | null;
  experience_status: ExperienceStatus;
  profile_picture: string | null;
}

export interface User {
  id: number | null | string;
  username: string;
  email: string;
  birth_date: string | null;
  points: number;
  role: string;
  personal_profile: PersonalProfile | null;
  date_joined: string;
  is_active: boolean
}

export interface updateUser {
  username: string | null;
  email: string | null;
  package: string | null;
  status: string | null | boolean;
  id: number | null | string;
}
export interface updateUserData {
  username: string | null;
  email: string | null;
  package: string | null;
  // status: string | null | boolean;
  id: number | null | string;
}

interface Feature {
  title: string;
}

export interface PackageType {
  id?: number | string;
  name: string;
  price: string | number;
  description: string;
  features: Feature[];
  experience_limit: number;
  duration_in_days: number;
}

export interface IRequst {
  id: string;
  name: string;
  email: string;
  package: string;
  status: string;
  queries: number;
  joinDate: string;
  phone: string;
  request: string;
}

export interface UserQueriesProps {
  setEmail: (value: string) => void;
  title: string;
}

export interface IReward {
  id: string;
  name: string;
  email: string;
  date: string;
  status: string;
  package: string;
  number_of_experience: number;
}


export interface LoginResponse {
  refresh: string;
  access: string;
  user: User;
}


export interface LoginCredentials {
  username: string;
  email: string;
  password: string;
}

export interface AuthState {
  access: string;
  refresh: string;
  user: User | null;
}

export interface Role {
  id: number;
  username: string;
  email: string;
  role: "superadmin" | "moderator" | "user" | "admin"; 
}

type PackageFeature = {
  title: string;
};

export interface Package {
  id?: number;
  name: string;
  price: string | number;
  description: string;
  features: PackageFeature[];
  experience_limit?: number;
  duration_in_days?: number;
}

export interface PackageResponse {
  count: number | null;
  next: number | null;
  results: Package[];
  previous: number | null;
}

export interface UserResponse {
  count: number;
  next: number | string;
  previous: number | string;
  results: User[];
}

export interface PackagePercentage {
  package_name: string;
  percentage: number;
}

export interface DashboardAnalytics {
  monthly_revenue: string;
  total_users: number;
  active_packages: number;
  package_percentages: PackagePercentage[];
}
export interface RevenueTimeframe {
  labels: string[];
  values: number[];
}


export interface RevenueGrowthChart {
  [timeframe: string]: RevenueTimeframe;
  // Keys like: "3m", "6m", "9m", "12m"
}
// types/activity.ts বা interfaces/activity.ts

export interface ActivityItem {
  id: number;
  actor: number; // user ID who performed the action
  verb: string; // "package-updated" | "user-registered" ইত্যাদি
  description: string; // "Package updated: None to JVAI"
  timestamp: string; // ISO string: "2025-11-25T20:50:37.643474Z"
  timesince: string; // "an hour ago", "5 hours ago"
}

export interface ActivityResponse {
  count: number;
  next: string | null | number;
  previous: string | null | number;
  results: ActivityItem[];
}

export interface UserProfile {
  id: number;
  name: string;
  age: number | null;
  gender: string | null;
  profile_picture: string | null;
  favorite_color: string | null;
  smoking_status: string | null;
  accessibility_needs: string | null;
  subscription: string | null;

  // Arrays
  hobbies: string[];
  favorite_cuisines: string[];
  favorite_desserts: string[];
  entertainment_preferences: string[];

  // Nested object
  experience_status: ExperienceStatus;
}




export interface UserProfileResponse {
  user: User;
  profile: UserProfile;
}