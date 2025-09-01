import { test, expect } from "@playwright/test";
import { TodoPage } from "../pages/TodoPage";
import { TODO_ITEMS } from "../data/todo-items";

test.describe.skip("New Todo", () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.navigate();
  });

  test("should allow me to add todo items", async () => {
    await todoPage.addTodo(TODO_ITEMS[0]);
    await todoPage.assertTodos([TODO_ITEMS[0]]);
    await todoPage.addTodo(TODO_ITEMS[1]);
    await todoPage.assertTodos([TODO_ITEMS[0], TODO_ITEMS[1]]);
    await todoPage.checkNumberOfTodosInLocalStorage(2);
  });

  test("should clear text input field when an item is added", async () => {
    await todoPage.addTodo(TODO_ITEMS[0]);
    await expect(todoPage.newTodoInput).toBeEmpty();
    await todoPage.checkNumberOfTodosInLocalStorage(1);
  });

  test("should append new items to the bottom of the list", async () => {
    await createDefaultTodos(todoPage);
    await todoPage.assertTodoCount(3);
    await todoPage.assertTodos(TODO_ITEMS);
    await todoPage.checkNumberOfTodosInLocalStorage(3);
  });
});

async function createDefaultTodos(todoPage: TodoPage) {
  for (const item of TODO_ITEMS) {
    await todoPage.addTodo(item);
  }
}
