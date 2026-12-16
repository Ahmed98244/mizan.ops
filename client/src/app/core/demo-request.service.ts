import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

export interface DemoRequest {
  fullName: string;
  jobTitle?: string | null;
  email: string;
  company: string;
  sector?: string | null;
}

// The site is static (GitHub Pages), so demo requests go to Web3Forms, which emails them to the team.
// The access key is public by design (it only allows sending to the inbox it was made for).
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
const WEB3FORMS_KEY = 'f9201f99-e01c-4c7a-b9e0-cf583826e53c';

@Injectable({ providedIn: 'root' })
export class DemoRequestService {
  private readonly http = inject(HttpClient);

  submit(request: DemoRequest): Observable<void> {
    const body = {
      access_key: WEB3FORMS_KEY,
      subject: `طلب عرض تجريبي — ${request.company}`,
      from_name: 'mizan.ops website',
      name: request.fullName,
      email: request.email,
      company: request.company,
      job_title: request.jobTitle ?? '',
      sector: request.sector ?? '',
      botcheck: '',
    };
    return this.http.post<{ success: boolean; message?: string }>(WEB3FORMS_URL, body).pipe(
      map((res) => {
        if (!res.success) throw new Error(res.message || 'Submission failed');
      }),
    );
  }
}
