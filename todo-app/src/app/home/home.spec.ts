import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../app.routes';
import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add trimmed to-do items and subtasks', () => {
    component.newTodoTitle = '  plan the week  ';
    component.addTodo();

    const todo = component.todos[1];
    expect(todo.title).toBe('plan the week');

    todo.newSubtaskTitle = '  review calendar  ';
    component.addSubtask(todo);
    expect(todo.subtasks[0].title).toBe('review calendar');
  });
});
