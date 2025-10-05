import {Component, OnInit} from '@angular/core';
import {Router} from "@angular/router";

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit{
  time: any;
  elem: any;
  CurrentTime: any;
  isFullScreen: string | undefined;

  constructor( private router: Router) {

  }

  logOut() {
    this.router.navigate(['/pos-login']);
  }



  openFullscreen() {
    localStorage.setItem('fullScreen', 'Yes');
    if (this.elem.requestFullscreen) {
      this.elem.requestFullscreen();
    } else if (this.elem.mozRequestFullScreen) {
      /* Firefox */
      this.elem.mozRequestFullScreen();
    } else if (this.elem.webkitRequestFullscreen) {
      /* Chrome, Safari and Opera */
      this.elem.webkitRequestFullscreen();
    } else if (this.elem.msRequestFullscreen) {
      /* IE/Edge */
      this.elem.msRequestFullscreen();
    }
    // @ts-ignore
    this.isFullScreen = localStorage.getItem('fullScreen');
  }

  ngOnInit(): void {
    this.time = Date.now();
    setInterval(() => {
      // this.CurrentTime = new Date().getHours() + ':' + (new Date().getMinutes() < 10 ? '0' : '') + new Date().getMinutes();
      this.CurrentTime = new Date().getHours() + ':' + (new Date().getMinutes() < 10 ? '0' : '') + new Date().getMinutes() + ':' + (new Date().getSeconds() < 10 ? '0' : '') + new Date().getSeconds();
    }, 1);
  }






}


