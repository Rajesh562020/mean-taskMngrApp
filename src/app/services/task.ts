import { Injectable, signal } from '@angular/core';
import { TaskItem } from '../models/task-item.model';

@Injectable({
  providedIn: 'root'
})
export class Task {
  // For storing tasks
  tasks = signal<TaskItem[]>([]);
  // For storing the task being edited
  editingTask = signal<TaskItem | null>(null);
  // Method to add a new task
  addTask(task: string, status : string ){
    this.tasks.update((prev)=>{
      return [...prev, {task, status}];
    });
    console.log(">>>>>service",this.tasks());
  }

  // Delete a task by its text
  deleteTask(taskText : string){
    this.tasks.update((prev) => prev.filter(x => x.task !== taskText));
  }
  
  // Method for updating the task status
  updateTaskStatus(taskText : string, updatedStatus : string){
    this.tasks.update((prev) => {
      
      const findTask = prev.find(x => x.task === taskText);

      if(findTask){
         return [...prev.filter((x) => x.task !== taskText),{task : taskText, status : updatedStatus}];
      } else{
       return prev;
      }
    })
  }

  // Start editing a task
  startEditTask(task: TaskItem) {
    this.editingTask.set(task);
  }

  // Update after edit
  updateTask(oldTask: string, newTask: string, newStatus: string) {
    this.tasks.update(old =>
      old.map(t =>
        t.task === oldTask ? { task: newTask, status: newStatus } : t
      )
    );
    this.editingTask.set(null); // clear editing
  }

}
