import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-interpolation-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './interpolation-demo.component.html',
  styleUrls: ['./interpolation-demo.component.css']
})

export class InterpolationDemoComponent {
    // Basic properties   
    title = 'Praktikum Interpolation';   
    description = 'Belajar cara menggunakan interpolation di Angular';      
    
    //Number   
    price = 150000;   
    quantity = 5; 

    // Tambahkan di class InterpolationDemoComponent 
    Math = Math;  // Expose Math object ke template 

     // Boolean   
     isAvailable = true;   
     isDiscount = false; 

      // Array   
      colors = ['Merah', 'Hijau', 'Biru', 'Kuning']; 

       // Object   
       product = {     
        name: 'Laptop Asus',     
        category: 'Electronics',     
        price: 12000000,     
        stock: 15   
      }; 

       user = {     
        firstName: 'Budi',     
        lastName: 'Santoso',     
        email: 'budi@email.com',     
        age: 25   
      }; 

       // Date   
       today = new Date(); 

        // Method yang mengembalikan nilai   
        getFullName(): string {     
          return `${this.user.firstName} ${this.user.lastName}`;   
        } 

         getTotalPrice(): number {     
          return this.price * this.quantity;   
        } 

         getDiscountPrice(): number {     
          return this.product.price * 0.9; // Diskon 10%   
          } 

           getGreeting(): string {     
            const hour = new Date().getHours();     
            if (hour < 12) return 'Selamat Pagi';     
            if (hour < 18) return 'Selamat Siang';     
            return 'Selamat Malam';   
          } 

           // Expression helper   
           formatCurrency(amount: number): string {     
            return 'Rp ' + amount.toLocaleString('id-ID');   
          } 
        }