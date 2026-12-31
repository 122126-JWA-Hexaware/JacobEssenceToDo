import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private http = inject(HttpClient);
  message = signal('');

  login(username: string, password: string) {
    this.message.set('');
    this.http
      .post<{ token: string; username: string }>(
        'http://localhost:8080/api/auth/login',
        { username, password },
      )
      .subscribe({
        next: (res) => {
          localStorage.setItem('token', res.token);
          this.message.set(`Logged in as ${res.username}`);
        },
        error: (err: HttpErrorResponse) =>
          this.message.set(
            err.status === 401 ? 'Wrong username or password.' : 'Could not log in. Is the backend running?',
          ),
      });
  }
}