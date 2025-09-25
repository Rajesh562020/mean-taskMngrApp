import { Component, computed, inject, signal } from '@angular/core';
import { TaskForm } from './components/task-form/task-form';
import { TaskList } from './components/task-list/task-list';
import { Task } from './services/task';
import { Auth } from './services/auth';
import { AuthPage } from './components/auth-page/auth-page';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [TaskForm, TaskList, AuthPage, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  constructor(public auth: Auth) {}

   taskService = inject(Task);
   authService = inject(Auth);  
   tasks = this.taskService.tasks;

   logout() {
    this.authService.logout();
   }
   
   todoItems = computed(() => {
    const tasks = this.tasks();
    return tasks.filter(x => x.status === 'todo')
   });

   inProgressItems = computed(() => {
    const tasks = this.tasks();
    return tasks.filter(x => x.status === 'inProgress')
   });

    completedItems = computed(() => {
    const tasks = this.tasks();
    return tasks.filter(x => x.status === 'completed')
   });
}
