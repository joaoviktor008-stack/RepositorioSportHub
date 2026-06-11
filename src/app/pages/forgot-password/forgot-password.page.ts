import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule, RouterModule],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/login"></ion-back-button>
        </ion-buttons>
        <ion-title>Recuperar Senha</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding" color="light">
      <div class="form-container">
        <p>Informe o seu e-mail cadastrado. Enviaremos um link para você redefinir sua senha.</p>
        <form [formGroup]="forgotForm" (ngSubmit)="resetPassword()">
          <ion-item class="ion-margin-bottom" color="white">
            <ion-icon name="mail-outline" slot="start"></ion-icon>
            <ion-input label="E-mail" labelPlacement="floating" type="email" formControlName="email"></ion-input>
          </ion-item>
          <ion-button expand="block" type="submit" [disabled]="forgotForm.invalid">
            Enviar Link de Recuperação
          </ion-button>
        </form>
      </div>
    </ion-content>
  `,
  styles: [`.form-container { max-width: 400px; margin: 0 auto; padding-top: 1rem; }`]
})
export class ForgotPasswordPage {
  forgotForm;
  private authService = inject(AuthService);
  private toastCtrl = inject(ToastController);
  private router = inject(Router);

  constructor(private fb: FormBuilder) {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  async resetPassword() {
    if (this.forgotForm.valid) {
      try {
        await this.authService.resetPassword(this.forgotForm.value.email!);
        const toast = await this.toastCtrl.create({
          message: 'E-mail de recuperação enviado!',
          duration: 3000,
          color: 'success'
        });
        toast.present();
        this.router.navigate(['/login']);
      } catch (error: any) {
        const toast = await this.toastCtrl.create({
          message: 'Erro: ' + error.message,
          duration: 3000,
          color: 'danger'
        });
        toast.present();
      }
    }
  }
}
