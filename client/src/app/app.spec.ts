import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    // Start every test as a first-time visitor: Arabic, dark theme, nothing saved.
    localStorage.clear();
    document.documentElement.setAttribute('lang', 'ar');
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('data-theme', 'dark');

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('renders the hero headline and every section in Arabic by default', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('h1')?.textContent).toContain('كل قرار في مصنعك');
    for (const id of ['product', 'engines', 'how', 'results', 'sectors', 'demo', 'about']) {
      expect(page.querySelector(`#${id}`), `section #${id}`).toBeTruthy();
    }
  });

  it('switches between dark and light themes from the navbar', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const root = document.documentElement;

    const toggle = fixture.nativeElement.querySelector('button[aria-label*="الوضع"]') as HTMLButtonElement;
    toggle.click();
    await fixture.whenStable();
    expect(root.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('mizan-theme')).toBe('light');

    toggle.click();
    await fixture.whenStable();
    expect(root.getAttribute('data-theme')).toBe('dark');
  });

  it('switches the whole page to English and back', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const root = document.documentElement;
    const langButton = page.querySelector('.lang-btn') as HTMLButtonElement;

    langButton.click();
    await fixture.whenStable();
    expect(page.querySelector('h1')?.textContent).toContain('Every decision in your factory');
    expect(page.querySelector('#demo h2')?.textContent).toContain('See the optimal plan');
    expect(root.getAttribute('lang')).toBe('en');
    expect(root.getAttribute('dir')).toBe('ltr');
    expect(document.title).toContain('Decision intelligence');
    expect(localStorage.getItem('mizan-lang')).toBe('en');

    langButton.click();
    await fixture.whenStable();
    expect(page.querySelector('h1')?.textContent).toContain('كل قرار في مصنعك');
    expect(root.getAttribute('dir')).toBe('rtl');
    expect(localStorage.getItem('mizan-lang')).toBe('ar');
  });
});
