import { Page, Locator, expect } from "@playwright/test";

export class TodoPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly toggleAllButton: Locator;
  readonly clearCompletedButton: Locator;
  readonly todoCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByPlaceholder("What needs to be done?");
    this.todoItems = page.getByTestId("todo-item");
    this.toggleAllButton = page.getByLabel("Mark all as complete");
    this.clearCompletedButton = page.getByRole("button", {
      name: "Clear completed",
    });
    this.todoCount = page.getByTestId("todo-count");
  }

  async navigate() {
    await this.page.goto("/");
  }

  async addTodo(text: string) {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press("Enter");
  }

  async assertTodoCount(count: number) {
    await expect(this.todoCount).toContainText(String(count));
  }

  async assertTodos(todos: string[]) {
    await expect(this.todoItems).toHaveText(todos);
  }

  async checkNumberOfTodosInLocalStorage(expected: number) {
    return await this.page.waitForFunction((e) => {
      return JSON.parse(localStorage["react-todos"]).length === e;
    }, expected);
  }

  async checkNumberOfCompletedTodosInLocalStorage(expected: number) {
    return await this.page.waitForFunction((e) => {
      return (
        JSON.parse(localStorage["react-todos"]).filter(
          (todo: any) => todo.completed
        ).length === e
      );
    }, expected);
  }

  async checkTodosInLocalStorage(title: string) {
    return await this.page.waitForFunction((t) => {
      return JSON.parse(localStorage["react-todos"])
        .map((todo: any) => todo.title)
        .includes(t);
    }, title);
  }
}
