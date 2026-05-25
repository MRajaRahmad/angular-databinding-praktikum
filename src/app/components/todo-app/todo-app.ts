import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo-app',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './todo-app.component.html',
  styleUrls: ['./todo-app.component.css']
})
export class TodoAppComponent {

  newTodo = '';

  todos: Todo[] = [
    {
      id: 1,
      title: 'Belajar Angular',
      completed: false
    },
    {
      id: 2,
      title: 'Mengerjakan Praktikum',
      completed: true
    }
  ];

  addTodo(): void {

    if (this.newTodo.trim() === '') {
      return;
    }

    this.todos.push({
      id: this.todos.length + 1,
      title: this.newTodo,
      completed: false
    });

    this.newTodo = '';
  }

  toggleTodo(todo: Todo): void {
    todo.completed = !todo.completed;
  }

  deleteTodo(id: number): void {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }

}