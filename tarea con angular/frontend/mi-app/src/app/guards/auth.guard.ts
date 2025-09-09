import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private api: ApiService, private router: Router){}
  async canActivate(): Promise<boolean>{
    try {
      await firstValueFrom(this.api.check());
      return true;
    } catch {
      this.router.navigate(['/login']);
      return false;
    }
  }
}