import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IonicModule, ToastController } from '@ionic/angular';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule, RouterModule],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/login"></ion-back-button>
        </ion-buttons>
        <ion-title>Nova Conta</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding" color="light">
      <div class="form-container">
        <p class="ion-text-center">Preencha seus dados para começar a usar o SportHub.</p>
        
        <form [formGroup]="registerForm" (ngSubmit)="register()">
          <ion-item class="ion-margin-bottom" color="white">
            <ion-icon name="person-outline" slot="start"></ion-icon>
            <ion-input label="Nome" labelPlacement="floating" type="text" formControlName="name"></ion-input>
          </ion-item>
          
          <ion-item class="ion-margin-bottom" color="white">
            <ion-icon name="mail-outline" slot="start"></ion-icon>
            <ion-input label="E-mail" labelPlacement="floating" type="email" formControlName="email"></ion-input>
          </ion-item>

          <ion-item class="ion-margin-bottom" color="white">
            <ion-icon name="lock-closed-outline" slot="start"></ion-icon>
            <ion-input label="Senha" labelPlacement="floating" type="password" formControlName="password"></ion-input>
          </ion-item>

          <ion-button expand="block" type="submit" [disabled]="registerForm.invalid" class="ion-margin-top">
            Cadastrar
          </ion-button>
        </form>
      </div>
    </ion-content>
  `,
  styles: [`
    .form-container { max-width: 400px; margin: 0 auto; padding-top: 1rem; }
  `]
})
export class RegisterPage {
  registerForm: FormGroup;
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastCtrl = inject(ToastController);

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  async register() {
    if (this.registerForm.valid) {
      try {
        await this.authService.register(this.registerForm.value);
        this.router.navigate(['/tabs/dashboard']);
      } catch (error: any) {
        const toast = await this.toastCtrl.create({
          message: 'Erro no cadastro: ' + error.message,
          duration: 3000,
          color: 'danger'
        });
        toast.present();
      }
    }
  }
}
