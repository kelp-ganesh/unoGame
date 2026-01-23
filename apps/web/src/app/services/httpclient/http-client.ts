import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  SIGNIN_REQUEST_TYPE,
  SIGNIN_RESPONSE_TYPE,
  SIGNUP_REQUEST_TYPE,
  SIGNUP_RESPONSE_TYPE,
} from '@repo/utils';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  private readonly http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  onSignup({
    name,
    email,
    password,
    avatarId,
  }: SIGNUP_REQUEST_TYPE): Observable<SIGNUP_RESPONSE_TYPE> {
    return this.http.post<SIGNUP_RESPONSE_TYPE>(`${this.apiUrl}/auth/signup`, {
      name,
      email,
      password,
      avatarId,
    });
  }

  onSignin({ email, password }: SIGNIN_REQUEST_TYPE): Observable<SIGNIN_RESPONSE_TYPE> {
    return this.http.post<SIGNIN_RESPONSE_TYPE>(
      `${this.apiUrl}/auth/login`,
      { email, password },
      { withCredentials: true },
    );
  }
}
