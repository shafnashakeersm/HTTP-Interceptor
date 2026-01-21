import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>App Works</h1>`
})
export class AppComponent {

  constructor(private http: HttpClient) {
    localStorage.setItem('token', 'test-jwt-token');

    this.http.get('https://jsonplaceholder.typicode.com/posts')
      .subscribe();
  }
}
