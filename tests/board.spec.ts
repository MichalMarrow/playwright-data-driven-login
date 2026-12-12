// @ts-check
import { test, expect } from '@playwright/test';
//imports the functionality of the BoardPage class from the BoardPages.ts file
import { BoardPage } from '../pages/BoardPages';
//imports the boardScenarios data from the boardScenarios.json file
import boardScenarios from '../data/boardScenarios.json';
import { defineConfig } from '@playwright/test';
// Define an interface to represent the structure of each scenario in the boardScenarios.json file

export default defineConfig({
  testDir: './tests',
  use: {
    ignoreHTTPSErrors: true,
    headless: false,
  },
});
interface BoardScenario {
  id: string;
  project: string;
  column: string;
  task: string;
  tags: string[];
}
// Define constants for the demo URL and login credentials
const DEMO_URL = 'https://create-asana-like-pr-39y5.bolt.host/';
const CREDENTIALS = {
  username: 'admin',
  password: 'password123',
};

test.describe('Asana Demo Board - Data-Driven Tests', () => {
  for (const scenario of boardScenarios as BoardScenario[]) {
    test(`${scenario.id}: ${scenario.project} - ${scenario.task}`, async ({ page }) => {
      const boardPage = new BoardPage(page);
//utilizes the BoardPage class method goto to navigate to the demo URL,
//  login with the provided credentials, 
// select the specified project, 
// and verify that the specified task exists in the specified column with the expected tags
      await boardPage.goto(DEMO_URL);
      await boardPage.login(CREDENTIALS.username, CREDENTIALS.password);
      await boardPage.selectProject(scenario.project);
      await boardPage.verifyTaskInColumnWithTags(
        scenario.column,
        scenario.task,
        scenario.tags
      );
    });
  }
});
