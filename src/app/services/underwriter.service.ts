import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UnderWriter {
  id: string;
  name: string;
  dob: string;
}

@Injectable({ providedIn: 'root' })
export class UnderWriterService {
  private baseUrl = 'http://localhost:8080/api/users';
  constructor(private http: HttpClient) {}

  register(name: string, dob: string, password: string): Observable<UnderWriter> {
    const params = new HttpParams().set('name', name).set('dob', dob).set('password', password);
    return this.http.post<UnderWriter>(`${this.baseUrl}/registerUnderWriter`, null, { params });
  }

  getAll(): Observable<UnderWriter[]> {
    return this.http.get<UnderWriter[]>(this.baseUrl);
  }

  search(name: string): Observable<UnderWriter[]> {
    return this.http.get<UnderWriter[]>(`${this.baseUrl}/search`, { params: { name } });
  }

  delete(id: string): Observable<string> {
    return this.http.delete(`${this.baseUrl}/${id}`, { responseType: 'text' });
  }

  update(id: string, name: string, dob: string): Observable<UnderWriter> {
    const params = new HttpParams().set('name', name).set('dob', dob);
    return this.http.put<UnderWriter>(`${this.baseUrl}/${id}`, null, { params });
  }
}