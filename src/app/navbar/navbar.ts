import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
constructor(private r: Router){

  }

  gotohome(){
      this.r.navigateByUrl('')
  }
  gotoservices(){
      this.r.navigateByUrl('services')
  }
  gotoabout(){
    this.r.navigateByUrl('about-us')
  }
  gotocontact(){
    this.r.navigateByUrl('contact-us')
  }
}
