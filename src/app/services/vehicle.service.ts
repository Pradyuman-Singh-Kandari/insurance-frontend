import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface VehiclePolicy {
  policyId?: number;
  vehicleNo: string;
  vehicleType: string;
  customerName: string;
  engineNo: number;
  chassisNo: string;
  phoneNo: string;
  type: string;
  fromDate: string;
  toDate?: string;
  premiumAmount?: number;
  underWriterId: string;
}

@Injectable({ providedIn: 'root' })
export class VehicleService {
  private baseUrl = 'http://localhost:8080/api/vehicles';
  constructor(private http: HttpClient) {}

  register(policy: VehiclePolicy): Observable<VehiclePolicy> {
    return this.http.post<VehiclePolicy>(`${this.baseUrl}/register`, policy);
  }

  renew(id: number): Observable<VehiclePolicy> {
    return this.http.post<VehiclePolicy>(`${this.baseUrl}/renew/${id}`, {});
  }

  updateType(id: number, type: string): Observable<VehiclePolicy> {
    return this.http.put<VehiclePolicy>(`${this.baseUrl}/updateType/${id}?type=${type}`, {});
  }

  getAll(): Observable<VehiclePolicy[]> {
    return this.http.get<VehiclePolicy[]>(this.baseUrl);
  }

  delete(id: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/${id}`, { responseType: 'text' });
  }

  getByUnderwriter(uwId: string): Observable<VehiclePolicy[]> {
    return this.http.get<VehiclePolicy[]>(`${this.baseUrl}/underwriter/${uwId}`);
  }

  getPolicy(id: number): Observable<VehiclePolicy> {
    return this.http.get<VehiclePolicy>(`${this.baseUrl}/${id}`);
  }
}