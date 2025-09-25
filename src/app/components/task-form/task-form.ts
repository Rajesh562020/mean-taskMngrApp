import { Component, effect, inject } from '@angular/core';
import { ReactiveFormsModule ,FormGroup, FormControl, Validators } from '@angular/forms';
import { Task } from '../../services/task';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {
  taskService = inject(Task);

   taskForm = new FormGroup({
    task: new FormControl('', { nonNullable: true ,  validators: [Validators.required]}),
    status: new FormControl('todo', { nonNullable: true })
   });

   constructor(){
       // React to editingTask signal
    effect(() => {
      const editing = this.taskService.editingTask();
      if (editing) {
        this.taskForm.setValue({
          task: editing.task,
          status: editing.status
        });
      }
    });
   }

  formSubmitHandler() {
      const rawValue = this.taskForm.getRawValue();
      const editing = this.taskService.editingTask();

      if (editing) {
        // update existing task
        this.taskService.updateTask(
          editing.task,
          rawValue.task,
          rawValue.status
        );
      } else {
        // add new task
        this.taskService.addTask(rawValue.task, rawValue.status);
      }

      this.taskForm.reset({ task: '', status: 'todo' });
    }
  //  formSubmitHandler(){
  //   const rawValue = this.taskForm.getRawValue();
  //   this.taskService.addTask(rawValue.task, rawValue.status);
  //   // console.log(this.taskForm.value);
  //   // console.log(this.taskForm.getRawValue());
  //   this.taskForm.reset();
  //  }
}
