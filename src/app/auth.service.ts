import { Injectable,signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { environment } from '../environments/environment';
export type Role='CUSTOMER'|'LOAN_OFFICER'|'BRANCH_MANAGER'|'ADMIN';
@Injectable({providedIn:'root'})
export class AuthService{
 user=signal<any>(JSON.parse(localStorage.getItem('nexora_user')||'null'));
 token=()=>localStorage.getItem('nexora_token');
 constructor(private http:HttpClient){}
 login(email:string,password:string){return this.http.post<any>(environment.apiUrl+'/auth/login',{email,password}).pipe(tap(r=>{localStorage.setItem('nexora_token',r.accessToken);localStorage.setItem('nexora_user',JSON.stringify(r.user));this.user.set(r.user);}));}
 logout(){localStorage.removeItem('nexora_token');localStorage.removeItem('nexora_user');this.user.set(null);}
 hasRole(roles:Role[]){return !!this.user()&&roles.includes(this.user().role);}
}
