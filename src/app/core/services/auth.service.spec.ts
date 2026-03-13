import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { environment } from '../../../environments/environment';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.apiUrl}/users`;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start with no user and not logged in', () => {
    expect(service.currentUser()).toBeNull();
    expect(service.isLoggedIn()).toBe(false);
  });

  it('login() should store token and set user signal', () => {
    const mockUser = { _id: '1', name: 'John', lastName: 'Doe', email: 'john@test.com' };
    const mockResponse = { success: true, data: { token: 'jwt-token', user: mockUser } };

    service.login({ email: 'john@test.com', password: 'pass123' }).subscribe((res) => {
      expect(res.token).toBe('jwt-token');
      expect(res.user.name).toBe('John');
    });

    const req = httpMock.expectOne(`${apiUrl}/login`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);

    expect(localStorage.getItem('token')).toBe('jwt-token');
    expect(service.currentUser()?.name).toBe('John');
    expect(service.isLoggedIn()).toBe(true);
  });

  it('register() should store token and set user signal', () => {
    const mockUser = { _id: '2', name: 'Jane', lastName: 'Doe', email: 'jane@test.com' };
    const mockResponse = { success: true, data: { token: 'jwt-token-2', user: mockUser } };

    service.register({ name: 'Jane', lastName: 'Doe', email: 'jane@test.com', password: 'pass123' }).subscribe();

    const req = httpMock.expectOne(`${apiUrl}/register`);
    req.flush(mockResponse);

    expect(localStorage.getItem('token')).toBe('jwt-token-2');
    expect(service.currentUser()?.email).toBe('jane@test.com');
  });

  it('logout() should clear storage and reset user signal', () => {
    localStorage.setItem('token', 'some-token');
    localStorage.setItem('user', JSON.stringify({ _id: '1', name: 'John', lastName: 'Doe', email: 'j@j.com' }));

    service.logout();

    expect(localStorage.getItem('token')).toBeNull();
    expect(localStorage.getItem('user')).toBeNull();
    expect(service.currentUser()).toBeNull();
    expect(service.isLoggedIn()).toBe(false);
  });

  it('token getter should return value from localStorage', () => {
    expect(service.token).toBeNull();
    localStorage.setItem('token', 'abc');
    expect(service.token).toBe('abc');
  });
});
