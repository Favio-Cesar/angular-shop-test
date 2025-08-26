import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';
import { environment } from './../../environments/environment';
interface User {
  id: number;
  username: string;
  email: string;
  password: string;
}
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.userApiUrl;
  private emailFilter = `${this.apiUrl}?email=`;
  private userStorageName = "currentUser";
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;
  constructor(private http: HttpClient) {
    this.currentUserSubject = new BehaviorSubject<User | null>(
      JSON.parse(localStorage.getItem(this.userStorageName) || 'null')
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }
  login(email: string, password: string): Observable<User> {
    return this.http.get<User[]>(`${this.emailFilter}${email}`).pipe(
      map(users => {
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
          localStorage.setItem(this.userStorageName, JSON.stringify(user));
          this.currentUserSubject.next(user);
          return user;
        }
        throw new Error('Invalid email or password');
      }),
      catchError(error => {
        return throwError(() => new Error(error.message || 'Login failed'));
      })
    );
  }
  logout(): void {
    localStorage.removeItem(this.userStorageName);
    this.currentUserSubject.next(null); 
  }
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }
  isLoggedIn(): boolean {
    return !!this.getCurrentUser();
  }
}
