import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonGrid, 
  IonRow, 
  IonCol, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonCardContent, 
  IonButton 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.page.html',
  styleUrls: ['./product-list.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonGrid, IonRow, IonCol,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonButton
  ]
})
export class ProductListPage implements OnInit {

  cars = [
    {
      name: "Toyota Corolla",
      price: 850000,
      image: "https://source.unsplash.com/400x300/?toyota,car"
    },
    {
      name: "Honda Civic",
      price: 920000,
      image: "https://source.unsplash.com/400x300/?honda,civic"
    },
    {
      name: "Ford Mustang",
      price: 3100000,
      image: "https://source.unsplash.com/400x300/?mustang,car"
    },
    {
      name: "BMW 3 Series",
      price: 2800000,
      image: "https://source.unsplash.com/400x300/?bmw,car"
    },
    {
      name: "Mercedes-Benz C-Class",
      price: 3200000,
      image: "https://source.unsplash.com/400x300/?mercedes,car"
    },
    {
      name: "Tesla Model 3",
      price: 2700000,
      image: "https://source.unsplash.com/400x300/?tesla,car"
    }
  ];

  constructor() {}

  ngOnInit() {}

  addToCart(car: any) {
    alert(`${car.name} added to cart!`);
  }
}
