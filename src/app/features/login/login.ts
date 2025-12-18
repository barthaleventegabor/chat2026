import { Component, inject } from '@angular/core';
import { AuthService } from '../../shared/services/auth';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private auth = inject(AuthService)

  email=''
  password=''

  async login(){
    await this.auth.loginWithEmail(this.email, this.password);
  }

  async register(){
    await this.auth.registerWithEmail(this.email, this.password);
  }

  async googleAuth(){
    await this.auth.loginWithGoogle();
  }
}
