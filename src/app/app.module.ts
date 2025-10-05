import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {DashboardComponent} from "./pos/views/dashboard/dashboard.component";
import {NavbarComponent} from "./pos/views/navbar/navbar.component";
import {ToastrModule} from "ngx-toastr";
import {CustomerComponent} from "./pos/views/customer/customer.component";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {SalesComponent} from "./pos/views/sales/sales.component";
import {UpdateOrderComponent} from "./pos/views/update-order/update-order.component";
import {AddItemComponent} from "./pos/views/add-item/add-item.component";
import {DoctorChannelComponent} from "./pos/views/doctor-channel/doctor-channel.component";
import {DoctorComponent} from "./pos/views/doctor/doctor.component";
import {EmployeeComponent} from "./pos/views/employee/employee.component";
import {SupplierComponent} from "./pos/views/supplier/supplier.component";
import {UserRoleComponent} from "./pos/views/user-role/user-role.component";
import {UserComponent} from "./pos/views/user/user.component";
import { CheckRoomsComponent } from './pos/views/check-rooms/check-rooms.component';
import { CashierComponent } from './pos/views/cashier/cashier.component';
import { AvailableDocterComponent } from './pos/views/available-docter/available-docter.component';
import { UserLogsComponent } from './pos/views/user-logs/user-logs.component';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    NavbarComponent,
    CustomerComponent,
    SalesComponent,
    UpdateOrderComponent,
    AddItemComponent,
    DoctorChannelComponent,
    DoctorComponent,
    EmployeeComponent,
    SupplierComponent,
    UserRoleComponent,
    UserComponent,
    CheckRoomsComponent,
    CashierComponent,
    AvailableDocterComponent,
    UserLogsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ToastrModule,
    BrowserModule,
    BrowserAnimationsModule,  // Required for toastr animations
    ToastrModule.forRoot({     // Configure the ToastrModule
      positionClass: 'toast-top-right',
      timeOut: 3000,
      preventDuplicates: true,
    }),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
