import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Breed, CatImage } from '../models/breed.model';
import { ApiResponse } from '../models/api-response.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BreedService {
  readonly #http   = inject(HttpClient);
  readonly #api    = `${environment.apiUrl}/breeds`;
  readonly #imgApi = `${environment.apiUrl}/images`;

  getAll(): Observable<Breed[]> {
    return this.#http
      .get<ApiResponse<Breed[]>>(this.#api)
      .pipe(map((r) => r.data ?? []));
  }

  getById(id: string): Observable<Breed> {
    return this.#http
      .get<ApiResponse<Breed>>(`${this.#api}/${id}`)
      .pipe(map((r) => r.data!));
  }

  search(q: string): Observable<Breed[]> {
    return this.#http
      .get<ApiResponse<Breed[]>>(`${this.#api}/search`, { params: new HttpParams().set('q', q) })
      .pipe(map((r) => r.data ?? []));
  }

  getImagesByBreedId(breedId: string, limit = 10): Observable<CatImage[]> {
    return this.#http
      .get<ApiResponse<CatImage[]>>(`${this.#imgApi}/imagesbybreedid`, {
        params: new HttpParams().set('breed_id', breedId).set('limit', limit),
      })
      .pipe(map((r) => r.data ?? []));
  }
}
