import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { routes } from '../app.routes';
import { Login } from './login';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render a login form without navigation links', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('input[type="email"]')).not.toBeNull();
    expect(compiled.querySelector('input[type="password"]')).not.toBeNull();
    expect(compiled.querySelector('button[type="button"]')?.textContent).toContain('Log in');
    expect(compiled.querySelector('a')).toBeNull();
  });

  it('should navigate to the home page when Log in is clicked', async () => {
    fixture.detectChanges();
    fixture.nativeElement.querySelector('button[type="button"]').click();
    await fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/home');
  });

  it('should show the app title and feature checklist', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('#features-title')?.textContent).toContain('Get it Done');
    expect(compiled.querySelectorAll('.feature-list li')).toHaveLength(3);
  });
});
