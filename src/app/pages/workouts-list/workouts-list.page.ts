import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { IonicModule, ToastController, AlertController } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import { addOutline, trashOutline } from 'ionicons/icons';
import { FirestoreService } from '../../core/services/firestore.service';
import { Workout } from '../../core/models/types';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-workouts-list',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Meus Treinos</ion-title>
        <ion-buttons slot="end">
          <ion-button routerLink="/workout-form">
            <ion-icon name="add-outline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content color="light">
      <ion-list *ngIf="(workouts$ | async) as workouts">
        <div *ngIf="workouts.length === 0" class="ion-padding ion-text-center">
          <p>Você ainda não tem treinos registrados.</p>
        </div>
        
        <ion-card *ngFor="let workout of workouts">
          <ion-card-header>
            <ion-card-subtitle>{{ workout.sportType }}</ion-card-subtitle>
            <ion-card-title>{{ workout.name }}</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Data:</strong> {{ workout.date | date:'dd/MM/yyyy' }}</p>
            <p><strong>Duração:</strong> {{ workout.durationMinutes }} minutos</p>
            <p *ngIf="workout.observations"><strong>Obs:</strong> {{ workout.observations }}</p>
            <ion-button fill="clear" color="danger" (click)="deleteWorkout(workout.id!)">
              <ion-icon name="trash-outline" slot="start"></ion-icon> Excluir
            </ion-button>
          </ion-card-content>
        </ion-card>
      </ion-list>
    </ion-content>
  `,
  providers: [DatePipe]
})
export class WorkoutsListPage implements OnInit {
  private firestoreService = inject(FirestoreService);
  private alertCtrl = inject(AlertController);
  workouts$!: Observable<Workout[]>;

  constructor() {
    addIcons({ addOutline, trashOutline });
  }

  ngOnInit() {
    this.workouts$ = this.firestoreService.getWorkouts();
  }

  async deleteWorkout(id: string) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar exclusão',
      message: 'Deseja realmente excluir este treino?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Excluir', role: 'destructive', handler: () => this.firestoreService.deleteWorkout(id) }
      ]
    });
    await alert.present();
  }
}
