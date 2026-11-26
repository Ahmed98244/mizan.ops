import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { LanguageService } from '../../core/i18n/language.service';
import { DemoCta } from './demo-cta';

describe('DemoCta', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.setAttribute('lang', 'ar');

    TestBed.configureTestingModule({
      imports: [DemoCta],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  async function render() {
    const fixture = TestBed.createComponent(DemoCta);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  function type(el: HTMLElement, id: string, value: string) {
    const input = el.querySelector(`#${id}`) as HTMLInputElement;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  function submit(el: HTMLElement) {
    el.querySelector('form')!.dispatchEvent(new Event('submit'));
  }

  it('does not send an empty form and shows the required-field errors', async () => {
    const { fixture, el } = await render();
    submit(el);
    await fixture.whenStable();

    http.expectNone('/api/demo-requests');
    expect(el.querySelectorAll('small.err').length).toBe(3);
  });

  it('shows the field errors in English when the page is in English', async () => {
    TestBed.inject(LanguageService).set('en');
    const { fixture, el } = await render();
    submit(el);
    await fixture.whenStable();

    const errors = Array.from(el.querySelectorAll('small.err')).map((e) => e.textContent?.trim());
    expect(errors).toEqual(['Enter your full name', 'Enter a valid email address', 'Enter your company name']);
    http.expectNone('/api/demo-requests');
  });

  it('sends a valid request and shows the confirmation', async () => {
    const { fixture, el } = await render();
    type(el, 'fullName', '  Test User ');
    type(el, 'email', 'test@example.com');
    type(el, 'company', 'Test Factory');
    submit(el);

    const req = http.expectOne('/api/demo-requests');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      fullName: 'Test User',
      jobTitle: null,
      email: 'test@example.com',
      company: 'Test Factory',
      sector: null,
    });
    req.flush({ id: 1 }, { status: 201, statusText: 'Created' });
    await fixture.whenStable();

    expect(el.textContent).toContain('تم استلام طلبك');
  });

  it('explains when the server rate-limits the form', async () => {
    const { fixture, el } = await render();
    type(el, 'fullName', 'Test User');
    type(el, 'email', 'test@example.com');
    type(el, 'company', 'Test Factory');
    submit(el);

    http.expectOne('/api/demo-requests').flush(null, { status: 429, statusText: 'Too Many Requests' });
    await fixture.whenStable();

    expect(el.querySelector('[role="alert"]')?.textContent).toContain('بعد دقيقة');
  });
});
