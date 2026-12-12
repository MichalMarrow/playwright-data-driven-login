import { Page, Locator, expect } from '@playwright/test';

export class BoardPage {

  // Define the properties for the page and locators 
  // provided by Playwright's Page and Locator classes
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  //initialize the page and locators in the constructor
  constructor(page: Page) {
    this.page = page;
    //id of the username input field is 'username', 
    this.usernameInput = page.locator('#username');
    //id of the password input field is 'password'
    this.passwordInput = page.locator('#password');
    //button with name 'Sign in'
    this.submitButton = page.getByRole('button', { name: 'Sign in' });
  }

//method that goes to url
  async goto(url: string) {
    await this.page.goto(url);
  }
//method that logs in with username and password
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  //method that selects a project by its name
  async selectProject(projectName: string) {
    await this.page
      .locator('nav button')
      .filter({ has: this.page.locator('h2', { hasText: projectName }) })
      .click();
  }


  //function that verifies a task card with specific tags exists in a specific column
  async verifyTaskInColumnWithTags(columnName: string, taskTitle: string, tags: string[]) {
    // 1. Find the specific column container (e.g., "To Do")
    const column = this.page
      .locator('div.bg-gray-50')
      .filter({ has: this.page.locator('h2', { hasText: columnName }) });

    // 2. Inside that column, find the specific task card (e.g., "Implement user authentication")
    const taskCard = column
      .locator('div.bg-white')
      .filter({ has: this.page.locator('h3', { hasText: taskTitle }) });

    // 3. Assert the card exists and is visible inside that column
    await expect(taskCard).toBeVisible();

    // 4. Loop through each expected tag and assert it is visible inside that specific card
    for (const tag of tags) {
      await expect(taskCard.locator('span', { hasText: tag })).toBeVisible();
    }
  }
}
