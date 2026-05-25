import { Component } from '@angular/core';

@Component({
  selector: 'app-property-binding-demo',
  standalone: true,
  imports: [],
  templateUrl: './property-binding-demo.component.html',
  styleUrls: ['./property-binding-demo.component.css']
})
export class PropertyBindingDemoComponent {

  imageUrl = 'https://angular.io/assets/images/logos/angular/angular.svg';

  buttonDisabled = false;

  inputPlaceholder = 'Masukkan nama...';

  currentColor = 'blue';

  fontSize = 24;

  isActive = true;

  progressValue = 70;

  cardWidth = 300;

  username = 'Budi Santoso';

  profileImage = 'https://i.pravatar.cc/150?img=3';

}