import { Routes } from '@angular/router';
import { authGuard,roleGuard } from './guard';
import { LoginComponent } from './login.component';
import { DashboardComponent } from './dashboard.component';
import { DataPageComponent } from './data-page.component';
export const routes:Routes=[
 {path:'login',component:LoginComponent},
 {path:'dashboard',component:DashboardComponent,canActivate:[authGuard]},
 {path:'customers',component:DataPageComponent,data:{kind:'customers'},canActivate:[authGuard,roleGuard(['LOAN_OFFICER','BRANCH_MANAGER','ADMIN'])]},
 {path:'accounts',component:DataPageComponent,data:{kind:'accounts'},canActivate:[authGuard]},
 {path:'transactions',component:DataPageComponent,data:{kind:'transactions'},canActivate:[authGuard]},
 {path:'loans',component:DataPageComponent,data:{kind:'loans'},canActivate:[authGuard]},
 {path:'admin/roles',component:DataPageComponent,data:{kind:'roles'},canActivate:[authGuard,roleGuard(['ADMIN'])]},
 {path:'',pathMatch:'full',redirectTo:'dashboard'},{path:'**',redirectTo:'dashboard'}
];
