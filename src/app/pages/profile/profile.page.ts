import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, IonicModule],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Meu Perfil</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding" color="light">
      <div class="profile-header">
        <ion-avatar>
          <img src="https://ionicframework.com/docs/img/demos/avatar.svg" alt="Avatar Genérico" />
        </ion-avatar>
        <h2>{{ userEmail }}</h2>
      </div>

      <ion-list class="ion-margin-top">
        <ion-item button detail="true">
          <ion-icon name="settings-outline" slot="start"></ion-icon>
          <ion-label>Configurações da Conta</ion-label>
        </ion-item>
        <ion-item button detail="true">
          <ion-icon name="help-circle-outline" slot="start"></ion-icon>
          <ion-label>Ajuda e Suporte</ion-label>
        </ion-item>
      </ion-list>

      <div class="ion-padding-top">
        <ion-button expand="block" color="danger" (click)="logout()">
          Sair da Conta
        </ion-button>
      </div>
    </ion-content>
  `,
  styles: [`
    .profile-header { display: flex; flex-direction: column; align-items: center; padding: 2rem 0; }
    .profile-header ion-avatar { width: 80px; height: 80px; margin-bottom: 1rem; }
    .profile-header h2 { margin: 0; font-size: 1.2rem; color: var(--ion-color-dark); }
  `]
})
export class ProfilePage {
  private authService = inject(AuthService);
  private router = inject(Router);
  userEmail = this.authService.currentUser?.email || 'Usuário';

  async logout() {
    await this.authService.logout();
    this.router.navigate(['/login']);
  }
}
