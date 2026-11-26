import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface DemoRequest {
  fullName: string;
  jobTitle?: string | null;
  email: string;
  company: string;
  sector?: string | null;
}

@Injectable({ providedIn: 'root' })
export class DemoRequestService {
  private readonly http = inject(HttpClient);

  submit(request: DemoRequest): Observable<{ id: number }> {
    return this.http.post<{ id: number }>('/api/demo-requests', request);
  }
}
