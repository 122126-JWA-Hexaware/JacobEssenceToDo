Definition of Done
• The acceptance criteria in the issue are met.
• The code is reviewed and approved by at least one teammate.
• Automated tests cover the success case and main failure cases, and all pass in CI.
• Linting and formatting checks pass.
• Endpoints match the API specification, or the specification is updated in the same pull request.
• Protected endpoints are tested for unauthenticated access and access to another user’s data.
• No secrets are committed.
• The pull request is merged into main and the issue is closed.

API Endpoint

Register a new user: POST /auth/register
Log in: /auth/login
Get All To-Do items: GET /todos
Create To-Do item: POST /todos
Update a To-Do Item: PATCH /todos/{todoId}
Delete a To-Do Item: DELETE /todos/{todoId}
Add a Subtask to a To-Do Item: POST /todos/{todoId}/subtasks
Update or Toggle a Subtask: PATCH /todos/{todoId}/subtasks/{subtaskId}
Delete a Subtask:DELETE /todos/{todoId}/subtasks/{subtaskId}
