import { Component } from '@angular/core';

@Component({
  selector: 'app-event-binding-demo',
  standalone: true,
  imports: [],
  templateUrl: './event-binding-demo.component.html',
  styleUrls: ['./event-binding-demo.component.css']
})
export class EventBindingDemoComponent {

  // Click
  clickCount = 0;

  // Input
  inputText = '';

  // Mouse
  mouseX = 0;
  mouseY = 0;

  // Keyboard
  lastKey = '';

  // Checkbox
  isChecked = false;

  // Select
  selectedOption = '';

  // CLICK EVENT
  handleClick(): void {
    this.clickCount++;
  }

  // INPUT EVENT
  handleInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.inputText = target.value;
  }

  // MOUSE EVENT
  handleMouseMove(event: MouseEvent): void {
    this.mouseX = event.clientX;
    this.mouseY = event.clientY;
  }

  // KEYBOARD EVENT
  handleKeydown(event: KeyboardEvent): void {
    this.lastKey = event.key;
  }

  // CHECKBOX EVENT
  handleCheckbox(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.isChecked = target.checked;
  }

  // SELECT EVENT
  handleSelect(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.selectedOption = target.value;
  }

}