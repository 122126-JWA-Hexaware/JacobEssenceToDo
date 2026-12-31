package com.revature.controllers;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

import com.revature.models.NewTask;
import com.revature.models.Task;
import com.revature.models.User;
import com.revature.repos.TaskRepository;
import com.revature.repos.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/todos")
public class TaskController {
    private final TaskRepository todos;
    private final UserRepository users;

    public TaskController(TaskRepository todos, UserRepository users) {
        this.todos = todos;
        this.users = users;
    }

    @GetMapping
    public List<Task> getTodosByUserId(@RequestAttribute("userId") long userID) {
        return todos.findByOwnerId(userID);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Task createNewTodo(@RequestAttribute("userId") long userID, @RequestBody NewTask body) {
        if(body.getTitle()== null || body.getTitle().isBlank() || body.getDescription() == null || body.getDescription().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        }

        User user = users.findById(userID).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

        return todos.save(new Task(body.getTitle(), body.getDescription(), false, user));
    }

    @PostMapping("/complete")
    public Task completeTodo(@RequestAttribute("taskId") long taskID, @RequestBody NewTask body) {
        if(body.getTitle()== null || body.getTitle().isBlank() || body.getDescription() == null || body.getDescription().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        }

        Task task = todos.findById(taskID).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

        task.setCompleted(true);
        return todos.save(task);
    }

    @DeleteMapping
    public void deleteTodo(@RequestAttribute("taskId") long taskID) {
        Task task = todos.findById(taskID).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        todos.delete(task);
    }
}
