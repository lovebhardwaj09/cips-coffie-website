import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about-us',
  imports: [],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css'
})
export class AboutUs {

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
