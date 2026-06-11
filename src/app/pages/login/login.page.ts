import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IonicModule, ToastController } from '@ionic/angular';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule, RouterModule],
  template: `
    <ion-content class="ion-padding" color="light">
      <div class="login-container">
        <div class="logo-section">
          <ion-icon name="fitness-outline" color="primary"></ion-icon>
          <h1>SportHub</h1>
          <p>Seu assistente de esportes e treinos</p>
        </div>

        <form [formGroup]="loginForm" (ngSubmit)="login()">
          <ion-item class="ion-margin-bottom" color="white">
            <ion-icon name="mail-outline" slot="start"></ion-icon>
            <ion-input label="E-mail" labelPlacement="floating" type="email" formControlName="email"></ion-input>
          </ion-item>
          <div *ngIf="loginForm.get('email')?.invalid && loginForm.get('email')?.touched" class="error-msg">
            E-mail inválido
          </div>

          <ion-item class="ion-margin-bottom" color="white">
            <ion-icon name="lock-closed-outline" slot="start"></ion-icon>
            <ion-input label="Senha" labelPlacement="floating" type="password" formControlName="password"></ion-input>
          </ion-item>
          <div *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched" class="error-msg">
            Senha obrigatória
          </div>

          <ion-button expand="block" type="submit" [disabled]="loginForm.invalid" class="ion-margin-top">
            Entrar
          </ion-button>
        </form>

        <div class="actions">
          <ion-button fill="clear" routerLink="/forgot-password">Esqueci minha senha</ion-button>
          <ion-button fill="clear" color="secondary" routerLink="/register">Criar nova conta</ion-button>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .login-container { display: flex; flex-direction: column; justify-content: center; height: 100%; max-width: 400px; margin: 0 auto; }
    .logo-section { text-align: center; margin-bottom: 2rem; }
    .logo-section ion-icon { font-size: 4rem; }
    .logo-section h1 { font-weight: bold; margin-bottom: 0; color: var(--ion-color-dark); }
    .logo-section p { color: var(--ion-color-medium); }
    .error-msg { color: var(--ion-color-danger); font-size: 0.8rem; margin-top: -10px; margin-bottom: 10px; padding-left: 10px; }
    .actions { display: flex; flex-direction: column; margin-top: 2rem; align-items: center; }
  `]
})
export class LoginPage {
  loginForm: FormGroup;
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastCtrl = inject(ToastController);

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  async login() {
    if (this.loginForm.valid) {
      try {
        await this.authService.login(this.loginForm.value);
        this.router.navigate(['/tabs/dashboard']);
      } catch (error: any) {
        const toast = await this.toastCtrl.create({
          message: 'Erro ao fazer login: ' + error.message,
          duration: 3000,
          color: 'danger'
        });
        toast.present();
      }
    }
  }
}
