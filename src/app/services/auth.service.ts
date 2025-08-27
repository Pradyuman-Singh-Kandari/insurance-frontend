import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'http://localhost:8080/api/auth';
  private role: string | null = null;
  private loggedIn = false;

  constructor(private http: HttpClient) {
    // restore login state from localStorage
    const savedRole = localStorage.getItem('role');
    const savedLogin = localStorage.getItem('isLoggedIn');
    if (savedRole && savedLogin === 'true') {
      this.role = savedRole;
      this.loggedIn = true;
    }
  }

  login(userId: string, password: string): Observable<string> {
  let params = new HttpParams().set('username', userId).set('password', password);
  return this.http.post(this.baseUrl + '/login', null, { params, responseType: 'text' });
}

  setRole(role: string) {
    this.role = role;
    this.loggedIn = true;
    localStorage.setItem('role', role);
    localStorage.setItem('isLoggedIn', 'true');
  }

  getRole(): string | null { return this.role; }
  isLoggedIn(): boolean { return this.loggedIn; }

  logout() {
    this.role = null;
    this.loggedIn = false;
    localStorage.removeItem('role');
    localStorage.removeItem('isLoggedIn');
  }
}