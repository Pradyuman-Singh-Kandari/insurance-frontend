import { Routes } from '@angular/router';
import { CoverPageComponent } from './components/cover-page/cover-page.component';
import { LoginComponent } from './components/login/login.component';

// Admin
import { AdminDashboardComponent } from './components/dashboards/admin-dashboard/admin-dashboard';
import { RegisterUnderwriterComponent } from './components/dashboards/admin-dashboard/register-underwriter.component';
import { SearchUnderwriterComponent } from './components/dashboards/admin-dashboard/search-underwriter.component';
import { ViewUnderwritersComponent } from './components/dashboards/admin-dashboard/view-underwriter.component';
import { DeleteUnderwriterComponent } from './components/dashboards/admin-dashboard/delete-underwriter.component';
import { ViewPoliciesUnderwriterComponent } from './components/dashboards/admin-dashboard/view-policies-underwriter.component';
import { UpdateUnderwriterPasswordComponent } from './components/dashboards/admin-dashboard/update-underwriter-password.component';

// Underwriter
import { UnderwriterDashboardComponent } from './components/dashboards/underwriter-dashboard/underwriter-dashboard';
import { RegisterPolicyComponent } from './components/dashboards/underwriter-dashboard/register-policy.component';
import { RenewPolicyComponent } from './components/dashboards/underwriter-dashboard/renew-policy.component';
import { ChangePolicyTypeComponent } from './components/dashboards/underwriter-dashboard/change-policy.component';
import { ViewPolicyComponent } from './components/dashboards/underwriter-dashboard/view-policy.component';
import { ViewAllPoliciesComponent } from './components/dashboards/underwriter-dashboard/view-all-policies.component';

import { adminGuard } from './guards/admin.guards';
import { underwriterGuard } from './guards/underwriter.guard';

export const appRoutes: Routes = [
  { path: '', component: CoverPageComponent },
  { path: 'login', component: LoginComponent },

  {
    path: 'admin-dashboard',
    component: AdminDashboardComponent,
    canActivate: [adminGuard],
    children: [
      { path: 'register-underwriter', component: RegisterUnderwriterComponent },
      { path: 'search-underwriter', component: SearchUnderwriterComponent },
      { path: 'view-underwriters', component: ViewUnderwritersComponent },
      { path: 'delete-underwriter', component: DeleteUnderwriterComponent },
      { path: 'view-policies-underwriter', component: ViewPoliciesUnderwriterComponent },
      { path: 'update-password', component: UpdateUnderwriterPasswordComponent }
    ]
  },

  {
    path: 'underwriter-dashboard',
    component: UnderwriterDashboardComponent,
    canActivate: [underwriterGuard],
    children: [
      { path: 'register-policy', component: RegisterPolicyComponent },
      { path: 'renew', component: RenewPolicyComponent },
      { path: 'change-type', component: ChangePolicyTypeComponent },
      { path: 'view-policy', component: ViewPolicyComponent },
      { path: 'all-policies', component: ViewAllPoliciesComponent }
    ]
  },

  { path: '**', redirectTo: '' }
];