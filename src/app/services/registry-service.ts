import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

export enum LookupStatus {
  SUCCESS = 'SUCCESS',
  NOT_FOUND = 'NOT_FOUND',
  ERROR = 'ERROR'
}

export interface LookupRegistryGetResponse {
  id: number;
  cep: string;
  status: LookupStatus;
  errorMessage: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class RegistryService {
  request = inject(HttpClient)

  getAllRegistries(page: number = 0, size: number = 5){
    return this.request.get(`${environment.registryUrl}?page=${page}&size=${size}`)
  }

  getRegistriesByCep(cep: string, page: number = 0, size: number = 5){
    return this.request.get(`${environment.registryUrl}/cep/${cep}?page=${page}&size=${size}`)
  }

  deleteRegistry(id: number){
    return this.request.delete(`${environment.registryUrl}/${id}`)
  }
}