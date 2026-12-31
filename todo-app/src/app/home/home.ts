import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface Subtask {
  id: number;
  title: string;
  completed: boolean;
  editing: boolean;
  draftTitle: string;
}

interface Todo {
  id: number;
  title: string;
  completed: boolean;
  editing: boolean;
  draftTitle: string;
  addingSubtask: boolean;
  newSubtaskTitle: string;
  subtasks: Subtask[];
}

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  newTodoTitle = '';
  private nextId = 4;

  todos: Todo[] = [
    {
      id: 1,
      title: 'go outside',
      completed: false,
      editing: false,
      draftTitle: '',
      addingSubtask: false,
      newSubtaskTitle: '',
      subtasks: [
        { id: 2, title: 'touch grass', completed: false, editing: false, draftTitle: '' },
        { id: 3, title: 'get money', completed: false, editing: false, draftTitle: '' },
      ],
    },
  ];

  addTodo(): void {
    const title = this.newTodoTitle.trim();
    if (!title) return;

    this.todos.push({
      id: this.nextId++,
      title,
      completed: false,
      editing: false,
      draftTitle: '',
      addingSubtask: false,
      newSubtaskTitle: '',
      subtasks: [],
    });
    this.newTodoTitle = '';
  }

  removeTodo(todoId: number): void {
    this.todos = this.todos.filter((todo) => todo.id !== todoId);
  }

  editTodo(todo: Todo): void {
    todo.draftTitle = todo.title;
    todo.editing = true;
  }

  saveTodo(todo: Todo): void {
    const title = todo.draftTitle.trim();
    if (!title) return;
    todo.title = title;
    todo.editing = false;
  }

  cancelTodoEdit(todo: Todo): void {
    todo.editing = false;
  }

  addSubtask(todo: Todo): void {
    const title = todo.newSubtaskTitle.trim();
    if (!title) return;

    todo.subtasks.push({
      id: this.nextId++,
      title,
      completed: false,
      editing: false,
      draftTitle: '',
    });
    todo.newSubtaskTitle = '';
    todo.addingSubtask = false;
  }

  removeSubtask(todo: Todo, subtaskId: number): void {
    todo.subtasks = todo.subtasks.filter((subtask) => subtask.id !== subtaskId);
  }

  editSubtask(subtask: Subtask): void {
    subtask.draftTitle = subtask.title;
    subtask.editing = true;
  }

  saveSubtask(subtask: Subtask): void {
    const title = subtask.draftTitle.trim();
    if (!title) return;
    subtask.title = title;
    subtask.editing = false;
  }

  cancelSubtaskEdit(subtask: Subtask): void {
    subtask.editing = false;
  }
}
