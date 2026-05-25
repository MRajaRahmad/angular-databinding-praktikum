import { Component } from '@angular/core';
import { TodoAppComponent } from './components/todo-app/todo-app';

@Component({
  selector: 'app-root',
  standalone: true,
 imports: [TodoAppComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

}