import { Component, inject, signal } from '@angular/core';
import { Auth } from '../../services/auth';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';

@Component({
  selector: 'app-auth-page',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './auth-page.html',
  styleUrl: './auth-page.css'
})
export class AuthPage {
  authService = inject(Auth);
   mode = signal<'login' | 'signup'>('login');

  authForm = new FormGroup({
    username: new FormControl('', { nonNullable: true }),
    password: new FormControl('', { nonNullable: true })
  });
  // username = signal('');
  // password = signal('');
  error = signal('');

  constructor(private auth: Auth) {}

  switchMode() {
    this.mode.set(this.mode() === 'login' ? 'signup' : 'login');
    this.error.set('');
  }

  submit() {
    // alert("Form submitted");
    // event.preventDefault(); 
    const rawValue = this.authForm.getRawValue();
    const user = rawValue.username;
    const pass = rawValue.password;
    console.log(">>>>>>>",user, pass);
    if (this.mode() === 'login') {
      if (!this.authService.login(user, pass)) {
        this.error.set('Invalid credentials');
      }
    } else {
      if (!this.authService.signup(user, pass)) {
        this.error.set('User already exists');
      }
    }
  }
}
