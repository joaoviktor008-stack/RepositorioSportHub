import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, ToastController } from '@ionic/angular';
import { FirestoreService } from '../../core/services/firestore.service';

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/events-list"></ion-back-button>
        </ion-buttons>
        <ion-title>Cadastrar Evento</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding" color="light">
      <form [formGroup]="eventForm" (ngSubmit)="saveEvent()">
        <ion-item class="ion-margin-bottom" color="white">
          <ion-input label="Nome do Evento" labelPlacement="stacked" formControlName="name" placeholder="Ex: Maratona 10k"></ion-input>
        </ion-item>

        <ion-item class="ion-margin-bottom" color="white">
          <ion-input label="Local" labelPlacement="stacked" formControlName="location"></ion-input>
        </ion-item>

        <ion-item class="ion-margin-bottom" color="white">
          <ion-input type="date" label="Data" labelPlacement="stacked" formControlName="date"></ion-input>
        </ion-item>

        <ion-item class="ion-margin-bottom" color="white">
          <ion-select label="Categoria" labelPlacement="stacked" formControlName="category">
            <ion-select-option value="Competição">Competição</ion-select-option>
            <ion-select-option value="Amistoso">Amistoso</ion-select-option>
            <ion-select-option value="Apresentação">Apresentação</ion-select-option>
            <ion-select-option value="Outros">Outros</ion-select-option>
          </ion-select>
        </ion-item>

        <ion-button expand="block" type="submit" [disabled]="eventForm.invalid" class="ion-margin-top">
          Salvar Evento
        </ion-button>
      </form>
    </ion-content>
  `
})
export class EventFormPage {
  eventForm: FormGroup;
  private fb = inject(FormBuilder);
  private firestoreService = inject(FirestoreService);
  private router = inject(Router);
  private toastCtrl = inject(ToastController);

  constructor() {
    this.eventForm = this.fb.group({
      name: ['', Validators.required],
      location: ['', Validators.required],
      date: ['', Validators.required],
      category: ['', Validators.required]
    });
  }

  async saveEvent() {
    if (this.eventForm.valid) {
      try {
        await this.firestoreService.addEvent(this.eventForm.value);
        const toast = await this.toastCtrl.create({
          message: 'Evento cadastrado com sucesso!',
          duration: 2000, color: 'success'
        });
        toast.present();
        this.router.navigate(['/tabs/events-list']);
      } catch (error) {
        const toast = await this.toastCtrl.create({
          message: 'Erro ao salvar: ' + error, duration: 2000, color: 'danger'
        });
        toast.present();
      }
    }
  }
}
