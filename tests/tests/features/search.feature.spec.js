// Generated from: tests\features\search.feature
import { test } from "playwright-bdd";

test.describe('Search Functionality', () => {

  test('to validate the search functionality  with valid source destination', async ({ Given, When, Then, And, page }) => { 
    await Given('user is on train search page', null, { page }); 
    await When('user fills the  source'); 
    await And('user fills the destination'); 
    await And('user selects the date'); 
    await And('user clicks on search button'); 
    await Then('user should be redirected to list  available of trains', null, { page }); 
  });

  test('to validate  the search functionality with out destination', async ({ Given, Then, And, page }) => { 
    await Given('user is on train search page', null, { page }); 
    await And('user fills the  source'); 
    await And('user selects the date'); 
    await Then('user will get and error message', null, { page }); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\search.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":2,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given user is on train search page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":4,"keywordType":"Action","textWithKeyword":"When user fills the  source","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"And user fills the destination","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And user selects the date","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user clicks on search button","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then user should be redirected to list  available of trains","stepMatchArguments":[]}]},
  {"pwTestLine":15,"pickleLine":10,"tags":[],"steps":[{"pwStepLine":16,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given user is on train search page","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":12,"keywordType":"Context","textWithKeyword":"And user fills the  source","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":13,"keywordType":"Context","textWithKeyword":"And user selects the date","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then user will get and error message","stepMatchArguments":[]}]},
]; // bdd-data-end