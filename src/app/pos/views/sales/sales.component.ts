import {Component, OnInit} from '@angular/core';
;

@Component({
  selector: 'app-sales',
  templateUrl: './sales.component.html',
  styleUrls: ['./sales.component.css']
})
export class SalesComponent implements OnInit {




  itemQty: number | undefined;
  subTotal: number | undefined;
  deliveryFee: number | undefined;
  grandTotal: number | undefined;

  ngOnInit(): void {

    this.subTotal = 5000;
    this.deliveryFee = 500;
    this.grandTotal = 5500;
  }

  constructor() {
  }



}
