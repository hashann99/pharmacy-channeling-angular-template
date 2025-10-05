import {Component, OnInit} from '@angular/core';

import {ToastrService} from "ngx-toastr";

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.css']
})
export class CustomerComponent implements OnInit {

  constructor( private message: ToastrService,) {
  }

  ngOnInit(): void {

  }







}
