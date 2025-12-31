
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  errorMessage = signal<string | null>(null);

  loginForm = this.fb.group({
    email: ['farmer@farm.com', [Validators.required, Validators.email]],
    password: ['password', [Validators.required]],
  });

  login() {
    this.errorMessage.set(null);
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      const success = this.authService.login(email!, password!);
      if (success) {
        const user = this.authService.currentUser();
        if (user) {
          const rolePath = user.role.toLowerCase();
          this.router.navigate(['/dashboard', rolePath]);
        }
      } else {
        this.errorMessage.set('Invalid email or password.');
      }
    }
  }
}
