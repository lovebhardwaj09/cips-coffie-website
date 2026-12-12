import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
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
   coffees= ["Affogate", "Americano","brevo","cappuccino","coconut latte","Cortado", "cuban","dirty","drip","Espresso","Faroda","	Flat White", "grinded","iced coffee","latte","lungo", "Mocha", "nitro", "picchalo","ristretto", ]

}
