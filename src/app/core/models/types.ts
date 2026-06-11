export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  createdAt?: string;
}

export interface Workout {
  id?: string;
  userId: string;
  name: string;
  sportType: string;
  date: string;
  durationMinutes: number;
  observations: string;
}

export interface SportEvent {
  id?: string;
  userId: string;
  name: string;
  location: string;
  date: string;
  category: string;
}
