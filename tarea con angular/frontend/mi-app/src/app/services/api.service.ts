import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  base = 'https://localhost:5001/api'; // Ajusta puerto si tu backend cambia
  constructor(private http: HttpClient) {}

  login(creds: any) { return this.http.post(`${this.base}/auth/login`, creds, { withCredentials: true }); }
  logout(){ return this.http.post(`${this.base}/auth/logout`, {}, { withCredentials: true }); }
  check(){ return this.http.get(`${this.base}/auth/check`, { withCredentials: true }); }

  getProducts(): Observable<Product[]> { return this.http.get<Product[]>(`${this.base}/products`, { withCredentials: true }); }
  createProduct(p: Product){ return this.http.post<Product>(`${this.base}/products`, p, { withCredentials: true }); }
  updateProduct(p: Product){ return this.http.put(`${this.base}/products/${p.id}`, p, { withCredentials: true }); }
  deleteProduct(id:number){ return this.http.delete(`${this.base}/products/${id}`, { withCredentials: true }); }
}