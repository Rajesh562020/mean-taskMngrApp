import { Component, computed, inject, input } from '@angular/core';
import { TaskItem } from '../../models/task-item.model';
import { Task } from '../../services/task';

@Component({
  selector: 'app-task-list-item',
  imports: [],
  templateUrl: './task-list-item.html',
  styleUrl: './task-list-item.css'
})
export class TaskListItem {
  //  taskText = input.required<string>();
   taskDetails = input.required<TaskItem>();
   taskStatus = ['todo', 'inProgress', 'completed'];
   taskService = inject(Task);

   action = computed(() => {
    const taskDetailsContent = this.taskDetails();
     return this.taskStatus.filter(x => taskDetailsContent.status !== x)
   })

   handleStatusChange(taskText : string, updatedStatus : string){
    this.taskService.updateTaskStatus(taskText,updatedStatus)
   }

   // Delete a task by its text
   deleteTaskHandler(taskText : string){
    this.taskService.deleteTask(taskText);
    console.log("Deleted",taskText);
    console.log("Remaining",this.taskService.tasks());
   }

   //Edit a task by its text
   editTaskHandler(){
    const taskDetailsContent = this.taskDetails();
    this.taskService.startEditTask(taskDetailsContent);
    console.log("Edit?????",taskDetailsContent);
   }

}
