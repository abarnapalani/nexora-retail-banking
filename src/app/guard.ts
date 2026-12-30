import { inject } from '@angular/core';
import { CanActivateFn,Router } from '@angular/router';
import { AuthService,Role } from './auth.service';
export const authGuard:CanActivateFn=()=>{const a=inject(AuthService);return a.user()?true:inject(Router).parseUrl('/login');};
export const roleGuard=(roles:Role[]):CanActivateFn=>()=>{const a=inject(AuthService);return a.hasRole(roles)?true:inject(Router).parseUrl('/dashboard');};
