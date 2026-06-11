import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Workout, SportEvent } from '../models/types';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class FirestoreService {
  private auth = inject(AuthService);

  private get userId() { return this.auth.currentUser?.uid || 'guest'; }

  // --- Workouts ---
  private workoutsSubject = new BehaviorSubject<Workout[]>([]);
  
  constructor() {
    this.loadWorkouts();
    this.loadEvents();
  }

  private loadWorkouts() {
    const data = JSON.parse(localStorage.getItem('workouts') || '[]');
    this.workoutsSubject.next(data.filter((w: any) => w.userId === this.userId));
  }

  getWorkouts(): Observable<Workout[]> {
    this.loadWorkouts(); // Recarrega o estado atual
    return this.workoutsSubject.asObservable();
  }

  async addWorkout(workout: Workout) {
    const data = JSON.parse(localStorage.getItem('workouts') || '[]');
    const newWorkout = { ...workout, id: Date.now().toString(), userId: this.userId };
    data.push(newWorkout);
    localStorage.setItem('workouts', JSON.stringify(data));
    this.loadWorkouts();
    return Promise.resolve();
  }

  async deleteWorkout(id: string) {
    let data = JSON.parse(localStorage.getItem('workouts') || '[]');
    data = data.filter((w: any) => w.id !== id);
    localStorage.setItem('workouts', JSON.stringify(data));
    this.loadWorkouts();
    return Promise.resolve();
  }

  // --- Events ---
  private eventsSubject = new BehaviorSubject<SportEvent[]>([]);

  private loadEvents() {
    const data = JSON.parse(localStorage.getItem('events') || '[]');
    this.eventsSubject.next(data.filter((e: any) => e.userId === this.userId));
  }

  getEvents(): Observable<SportEvent[]> {
    this.loadEvents();
    return this.eventsSubject.asObservable();
  }

  async addEvent(event: SportEvent) {
    const data = JSON.parse(localStorage.getItem('events') || '[]');
    const newEvent = { ...event, id: Date.now().toString(), userId: this.userId };
    data.push(newEvent);
    localStorage.setItem('events', JSON.stringify(data));
    this.loadEvents();
    return Promise.resolve();
  }

  async deleteEvent(id: string) {
    let data = JSON.parse(localStorage.getItem('events') || '[]');
    data = data.filter((e: any) => e.id !== id);
    localStorage.setItem('events', JSON.stringify(data));
    this.loadEvents();
    return Promise.resolve();
  }
}
