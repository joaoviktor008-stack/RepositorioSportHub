import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, ToastController } from '@ionic/angular';
import { FirestoreService } from '../../core/services/firestore.service';

@Component({
  selector: 'app-workout-form',
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/workouts-list"></ion-back-button>
        </ion-buttons>
        <ion-title>Cadastrar Treino</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding" color="light">
      <form [formGroup]="workoutForm" (ngSubmit)="saveWorkout()">
        <ion-item class="ion-margin-bottom" color="white">
          <ion-input label="Nome do Treino" labelPlacement="stacked" formControlName="name" placeholder="Ex: Corrida matinal"></ion-input>
        </ion-item>
        
        <ion-item class="ion-margin-bottom" color="white">
          <ion-select label="Tipo de Esporte" labelPlacement="stacked" formControlName="sportType">
            <ion-select-option value="Corrida">Corrida</ion-select-option>
            <ion-select-option value="Ciclismo">Ciclismo</ion-select-option>
            <ion-select-option value="Musculação">Musculação</ion-select-option>
            <ion-select-option value="Natação">Natação</ion-select-option>
            <ion-select-option value="Outros">Outros</ion-select-option>
          </ion-select>
        </ion-item>

        <ion-item class="ion-margin-bottom" color="white">
          <ion-input type="date" label="Data" labelPlacement="stacked" formControlName="date"></ion-input>
        </ion-item>

        <ion-item class="ion-margin-bottom" color="white">
          <ion-input type="number" label="Duração (minutos)" labelPlacement="stacked" formControlName="durationMinutes"></ion-input>
        </ion-item>

        <ion-item class="ion-margin-bottom" color="white">
          <ion-textarea label="Observações" labelPlacement="stacked" formControlName="observations"></ion-textarea>
        </ion-item>

        <ion-button expand="block" type="submit" [disabled]="workoutForm.invalid" class="ion-margin-top">
          Salvar Treino
        </ion-button>
      </form>
    </ion-content>
  `
})
export class WorkoutFormPage {
  workoutForm: FormGroup;
  private fb = inject(FormBuilder);
  private firestoreService = inject(FirestoreService);
  private router = inject(Router);
  private toastCtrl = inject(ToastController);

  constructor() {
    this.workoutForm = this.fb.group({
      name: ['', Validators.required],
      sportType: ['', Validators.required],
      date: ['', Validators.required],
      durationMinutes: ['', [Validators.required, Validators.min(1)]],
      observations: ['']
    });
  }

  async saveWorkout() {
    if (this.workoutForm.valid) {
      try {
        await this.firestoreService.addWorkout(this.workoutForm.value);
        const toast = await this.toastCtrl.create({
          message: 'Treino registrado com sucesso!',
          duration: 2000, color: 'success'
        });
        toast.present();
        this.router.navigate(['/tabs/workouts-list']);
      } catch (error) {
        const toast = await this.toastCtrl.create({
          message: 'Erro ao salvar: ' + error, duration: 2000, color: 'danger'
        });
        toast.present();
      }
    }
  }
}
