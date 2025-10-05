import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {LoginComponent} from "./pos/views/login/login.component";
import {DashboardComponent} from "./pos/views/dashboard/dashboard.component";
import {MainPanelComponent} from "./pos/views/main-panel/main-panel.component";
import {CustomerComponent} from "./pos/views/customer/customer.component";
import {SalesComponent} from "./pos/views/sales/sales.component";
import {UpdateOrderComponent} from "./pos/views/update-order/update-order.component";
import {AddItemComponent} from "./pos/views/add-item/add-item.component";
import {DoctorChannelComponent} from "./pos/views/doctor-channel/doctor-channel.component";
import {EmployeeComponent} from "./pos/views/employee/employee.component";
import {SupplierComponent} from "./pos/views/supplier/supplier.component";
import {UserRoleComponent} from "./pos/views/user-role/user-role.component";
import {UserComponent} from "./pos/views/user/user.component";
import {DoctorComponent} from "./pos/views/doctor/doctor.component";
import {CheckRoomsComponent} from "./pos/views/check-rooms/check-rooms.component";
import {CashierComponent} from "./pos/views/cashier/cashier.component";
import {AvailableDocterComponent} from "./pos/views/available-docter/available-docter.component";
import {UserLogsComponent} from "./pos/views/user-logs/user-logs.component";

const routes: Routes = [
  {
    path: '',
    component: LoginComponent
  },
  {
    path: 'pos-dashboard',
    component: DashboardComponent,
    children: [
      {
        path: 'over-view',
        component: MainPanelComponent
      },
      {
        path: 'config-customer',
        component: CustomerComponent
      },
      {
        path: 'sales',
        component: SalesComponent
      },
      {
        path: 'update-order',
        component: UpdateOrderComponent
      },
      {
        path: 'add-item',
        component: AddItemComponent
      },
      {
        path: 'doctor-channel',
        component: DoctorChannelComponent
      },
      {
        path: 'add-employee',
        component: EmployeeComponent
      },
      {
        path: 'add-supplier',
        component: SupplierComponent
      },
      {
        path: 'config-user-role',
        component: UserRoleComponent
      },
      {
        path: 'config-user',
        component: UserComponent
      },
      {
        path: 'add-doctor',
        component: DoctorComponent
      },
      {
        path: 'check-rooms',
        component: CheckRoomsComponent
      },
      {
        path: 'cashier',
        component: CashierComponent
      },
      {
        path: 'available-docter',
        component: AvailableDocterComponent
      },
      {
        path: 'user-log',
        component: UserLogsComponent
      }

      ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
