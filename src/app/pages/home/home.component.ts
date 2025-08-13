import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';     // *ngFor, *ngIf
import { RouterModule } from '@angular/router';      // routerLink

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  // Hero rotating keywords (shown under headline)
  focusKeywords = ['3D Printing', 'Electric Mobility', 'Smart Manufacturing'];

  // Products aligned to GT Tech
  products = [
    {
      name: '3D Printers',
      desc: 'Industrial & education-ready additive manufacturing solutions.',
      img: 'assets/images/3D-Printer.png',
      link: '/products/3d-printer'
    },
    {
      name: 'E-Rickshaws',
      desc: 'Eco-friendly electric mobility for urban transportation.',
      img: 'assets/images/Z14.jpeg',
      link: '/products/e-rickshaw'
    },
    {
      name: 'Small Commercial Vehicles',
      desc: 'Reliable, efficient logistics vehicles for last-mile delivery.',
      img: 'assets/images/car.png',
      link: '/products/scv'
    }
  ];

  // Partner logos (add files in /src/assets)
  partners = [
    { img: 'assets/dassault-logo.png', alt: 'Dassault Systèmes' },
    { img: 'assets/aws-logo.png', alt: 'AWS' },
    { img: 'assets/ashok-leyland-logo.png', alt: 'Ashok Leyland' },
    { img: 'assets/tata-motors-logo.png', alt: 'Tata Motors' }
  ];
}
