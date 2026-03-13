import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { BreedService } from './breed.service';
import { environment } from '../../../environments/environment';

describe('BreedService', () => {
  let service: BreedService;
  let httpMock: HttpTestingController;
  const api = `${environment.apiUrl}/breeds`;
  const imgApi = `${environment.apiUrl}/images`;

  const mockBreed = { id: 'abys', name: 'Abyssinian', origin: 'Egypt', temperament: 'Active', description: 'desc', life_span: '14-15', weight: { metric: '3-5' } };
  const mockBreeds = [mockBreed];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(BreedService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getAll() should return breeds array', () => {
    service.getAll().subscribe((breeds) => {
      expect(breeds.length).toBe(1);
      expect(breeds.at(0)?.id).toBe('abys');
    });

    const req = httpMock.expectOne(api);
    expect(req.request.method).toBe('GET');
    req.flush({ success: true, data: mockBreeds });
  });

  it('getAll() should return empty array when data is null', () => {
    service.getAll().subscribe((breeds) => {
      expect(breeds).toEqual([]);
    });

    httpMock.expectOne(api).flush({ success: true, data: null });
  });

  it('getById() should return a single breed', () => {
    service.getById('abys').subscribe((breed) => {
      expect(breed.name).toBe('Abyssinian');
    });

    const req = httpMock.expectOne(`${api}/abys`);
    expect(req.request.method).toBe('GET');
    req.flush({ success: true, data: mockBreed });
  });

  it('search() should pass q param and return breeds', () => {
    service.search('aby').subscribe((breeds) => {
      expect(breeds.at(0)?.name).toBe('Abyssinian');
    });

    const req = httpMock.expectOne((r) => r.url === `${api}/search` && r.params.get('q') === 'aby');
    expect(req.request.method).toBe('GET');
    req.flush({ success: true, data: mockBreeds });
  });

  it('getImagesByBreedId() should pass breed_id and limit params', () => {
    const mockImages = [{ id: 'img1', url: 'https://cdn.thecatapi.com/img1.jpg' }];

    service.getImagesByBreedId('abys', 5).subscribe((images) => {
      expect(images.at(0)?.id).toBe('img1');
    });

    const req = httpMock.expectOne(
      (r) => r.url === `${imgApi}/imagesbybreedid` && r.params.get('breed_id') === 'abys' && r.params.get('limit') === '5',
    );
    expect(req.request.method).toBe('GET');
    req.flush({ success: true, data: mockImages });
  });
});
