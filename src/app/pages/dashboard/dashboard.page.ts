import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { FirestoreService } from '../../core/services/firestore.service';
import { Workout, SportEvent } from '../../core/models/types';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Dashboard</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding" color="light">
      <div class="welcome-card">
        <h2>Bem-vindo ao SportHub</h2>
        <p>Acompanhe seu desempenho!</p>
      </div>

      <ion-grid>
        <ion-row>
          <ion-col size="6">
            <ion-card color="success">
              <ion-card-header>
                <ion-card-title class="metrics-title">{{ workoutsCount }}</ion-card-title>
                <ion-card-subtitle>Treinos Realizados</ion-card-subtitle>
              </ion-card-header>
            </ion-card>
          </ion-col>
          <ion-col size="6">
            <ion-card color="tertiary">
              <ion-card-header>
                <ion-card-title class="metrics-title">{{ eventsCount }}</ion-card-title>
                <ion-card-subtitle>Aventuras/Eventos</ion-card-subtitle>
              </ion-card-header>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>

      <h3 class="ion-padding-start">Ações Rápidas</h3>
      <ion-button expand="block" routerLink="/workout-form" class="ion-margin-bottom">
        + Registrar Treino
      </ion-button>
      <ion-button expand="block" color="secondary" routerLink="/event-form">
        + Adicionar Evento
      </ion-button>
    </ion-content>
  `,
  styles: [`
    .welcome-card { padding: 1rem; text-align: center; color: var(--ion-color-dark); }
    .metrics-title { font-size: 2.5rem; font-weight: bold; text-align: center; }
  `]
})
export class DashboardPage implements OnInit {
  private firestoreService = inject(FirestoreService);
  workoutsCount = 0;
  eventsCount = 0;

  ngOnInit() {
    this.firestoreService.getWorkouts().subscribe(w => this.workoutsCount = w.length);
    this.firestoreService.getEvents().subscribe(e => this.eventsCount = e.length);
  }
}
