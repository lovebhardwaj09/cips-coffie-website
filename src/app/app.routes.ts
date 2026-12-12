import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Services } from './services/services';
import { AboutUs } from './about-us/about-us';
import { ContactUs } from './contact-us/contact-us';

export const routes: Routes = [
    {
        path: '',
        component: Home,
        title: "home"
    },
     {
        path: 'services',
        component:Services ,
        title: "services"
    },
     {
        path: 'about-us',
        component: AboutUs,
        title: "aboutus"
    },
     {
        path: 'contact-us',
        component: ContactUs,
        title: "contactus"
    }
];
