import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { IonicModule, ToastController, AlertController } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import { addOutline, trashOutline, locationOutline } from 'ionicons/icons';
import { FirestoreService } from '../../core/services/firestore.service';
import { SportEvent } from '../../core/models/types';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-events-list',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Meus Eventos</ion-title>
        <ion-buttons slot="end">
          <ion-button routerLink="/event-form">
            <ion-icon name="add-outline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content color="light">
      <ion-list *ngIf="(events$ | async) as events">
        <div *ngIf="events.length === 0" class="ion-padding ion-text-center">
          <p>Nenhum evento agendado.</p>
        </div>
        
        <ion-card *ngFor="let ev of events">
          <ion-card-header>
            <ion-card-subtitle>{{ ev.category }}</ion-card-subtitle>
            <ion-card-title>{{ ev.name }}</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><ion-icon name="location-outline"></ion-icon> {{ ev.location }}</p>
            <p><strong>Data:</strong> {{ ev.date | date:'dd/MM/yyyy' }}</p>
            <ion-button fill="clear" color="danger" (click)="deleteEvent(ev.id!)">
              <ion-icon name="trash-outline" slot="start"></ion-icon> Excluir
            </ion-button>
          </ion-card-content>
        </ion-card>
      </ion-list>
    </ion-content>
  `,
  providers: [DatePipe]
})
export class EventsListPage implements OnInit {
  private firestoreService = inject(FirestoreService);
  private alertCtrl = inject(AlertController);
  events$!: Observable<SportEvent[]>;

  constructor() {
    addIcons({ addOutline, trashOutline, locationOutline });
  }

  ngOnInit() {
    this.events$ = this.firestoreService.getEvents();
  }

  async deleteEvent(id: string) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar exclusão',
      message: 'Excluir este evento?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Excluir', role: 'destructive', handler: () => this.firestoreService.deleteEvent(id) }
      ]
    });
    await alert.present();
  }
}
