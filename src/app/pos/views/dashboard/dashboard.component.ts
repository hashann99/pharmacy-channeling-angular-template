import {Component, OnInit} from '@angular/core';
// import {load} from "@angular-devkit/build-angular/src/utils/server-rendering/esm-in-memory-file-loader";
import {Router} from "@angular/router";

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit{
  ngOnInit(): void {
  }

  constructor(
              private router: Router) {
  }

  loadPage(url: string) {
    this.router.navigate([url]);
  }





}
