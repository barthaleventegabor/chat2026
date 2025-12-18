import { inject, Injectable,signal } from '@angular/core';
import { Auth, GoogleAuthProvider, signInWithPopup, User, onAuthStateChanged, signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword } from '@angular/fire/auth';


@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private auth = inject(Auth)
  private _user = signal<User|null>(null)

  user = this._user.asReadonly()

  constructor() {
    onAuthStateChanged(this.auth, (u) => {
      this._user.set(u)
    })
  }

  async loginWithGoogle() {
    const provider = new  GoogleAuthProvider();
    await signInWithPopup(this.auth, provider);
  }

  async registerWithEmail(email: string, password: string) {
    await createUserWithEmailAndPassword(this.auth, email, password);
  }

  async loginWithEmail(email: string, password: string) {
    await signInWithEmailAndPassword(this.auth, email, password);
  }

  async logout() {
    await signOut(this.auth);
  }
}