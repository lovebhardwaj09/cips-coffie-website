import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services {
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
