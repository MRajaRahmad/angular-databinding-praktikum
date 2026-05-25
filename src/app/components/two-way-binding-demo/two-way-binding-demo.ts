import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-two-way-binding-demo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './two-way-binding-demo.component.html',
  styleUrls: ['./two-way-binding-demo.component.css']
})
export class TwoWayBindingDemoComponent {

  username = 'Budi';

  email = '';

  message = '';

  quantity = 1;

  agreeTerms = false;

  selectedColor = 'blue';

  password = '';

  get passwordStrength(): string {

    const len = this.password.length;

    if (len === 0) return 'Kosong';

    if (len < 6) return 'Weak';

    if (len < 10) return 'Medium';

    return 'Strong';
  }

}