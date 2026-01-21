import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  constructor(private authService: AuthService) {}

  login() {
    const userData = {
      email: 'test@gmail.com',
      password: '123456'
    };

    this.authService.login(userData).subscribe(res => {
      this.authService.saveToken(res.token);
    });
  }
}
