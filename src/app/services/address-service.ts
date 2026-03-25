import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AddressService {
  request = inject(HttpClient)

  getAllAddresses(page: number = 0, size: number = 5){
    return this.request.get(`${environment.addressesUrl}?page=${page}&size=${size}`)
  }

  getAddressByCep(cep: string){
    return this.request.get(`${environment.addressesUrl}/cep/${cep}`)
  }

  getAddressById(id: number){
    return this.request.get(`${environment.addressesUrl}/${id}`)
  }

  updateAddress(id: number, addressData: any){
    return this.request.put(`${environment.addressesUrl}`, {
      id: id,
      ...addressData
    })
  }

  deleteAddress(id: number){
    return this.request.delete(`${environment.addressesUrl}/${id}`)
  }

}