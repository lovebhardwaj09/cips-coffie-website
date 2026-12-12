import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule, MatLabel } from '@angular/material/input';
import { Router } from '@angular/router';

  
interface Details {
  name: string;
  email: string;
  message:string
}

@Component({
  selector: 'app-contact-us',
  imports: [MatLabel, MatInputModule, MatButtonModule ,FormsModule ],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css'
})
export class ContactUs {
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
   user: Details = {
    name: '',
    email: '',
    message: ' '

  }
  submit(values: any) {
    console.log(this.user)
  }
  
}
