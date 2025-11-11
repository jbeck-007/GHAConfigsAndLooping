import data from "../../fixtures/looping.json";

context("Actions", () => {
  beforeEach(() => {
    cy.visit("https://example.cypress.io/commands/actions");
  });

  /* Notes: Creating tests dynamically
     You can generate separate it blocks in a loop. For example, given an array of test cases, use forEach (outside of any it) to define a new it(...) 
     for each case. This treats each iteration as an independent test, which is often ideal for stability. Each test will run in isolation (with fresh state), 
     and one failure won’t stop the others. This approach aligns with the DRY principle without sacrificing test isolation.
  */

  //#region Creating tests dynamically using data from a fixture
  //data must be available when spec file is loaded
  data.forEach((input, index) => {
    it(`testing looping - ${index}`, () => {
      cy.get(`#${input}`).type("fake@email.com");
      cy.get(`#${input}`).should("have.value", "fake@email.com");
    });
  });

  //#endregion

  /* Notes: Dyanmic loops inside one test
   Cypress will queue the commands for each iteration sequentially. However, be cautious: if one iteration fails, 
   the entire test fails at that point (subsequent iterations in that it won’t run). You also won’t get per-case 
   visibility in the Cypress Dashboard because it’s one test.

   If you do loop inside one test, make sure each iteration fully resets or returns the app to a base state if needed,
   or else a failure in the middle could leave the application in an unexpected state for later iterations.
  */

  //#region Iterating over multiple page elements
  it.only("Iterating over multiple page elements", () => {
    cy.get("#actions input").each(($input, index) => {
      cy.wrap($input).as(`input-${index}`);
      cy.get(`@input-${index}`).type("fake@email.com");
      cy.get(`@input-${index}`).should("have.value", "fake@email.com");
    });
  });
  //#endregion

  //#region Dynamically generating command chains using Lodash
  it("Dynamically generating command chains using Lodash", () => {
    var inputs = ["email1", "password1", "fullName", "description"];

    Cypress._.times(4, (index) => {
      cy.get(`#${inputs[index]}`).type("fake@email.com");
      cy.get(`#${inputs[index]}`).should("have.value", "fake@email.com");
    });
  });
  //#endregion

  /* Notes: Polling
     Rely on Cypress’s built-in retry mechanisms or use a recursive pattern instead of a while. Cypress commands like cy.get().should(...) automatically 
     retry until the condition is met or a timeout hits (for example, cy.get('#loader').should('not.exist') will keep checking for the element to disappear). 
     In many cases, this is enough to wait for dynamic conditions without writing any loop at all. If you truly need custom polling (like repeatedly checking a 
     random output until a specific value appears), implement it by recursion or iterative function calls.
     https://docs.cypress.io/app/core-concepts/introduction-to-cypress#Avoid-loops 
  */
});
