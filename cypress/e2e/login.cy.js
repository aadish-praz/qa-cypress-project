describe("Sauceemo Login Tests", () => {
  beforeEach(() => {
    cy.visit("https://www.saucedemo.com");
  });

  it("should login successfully with valid credentials", () => {
    cy.get("#user-name").type("standard_user");

    cy.get("#password").type("secret_sauce");

    cy.get("#login-button").click();

    cy.url().should("include", "/inventory.html");

    cy.get(".title").should("have.text", "Products");
  });

  it("should display an error with invalid credentials", () => {
    cy.get("#user-name").type("wrong_user");
    cy.get("#password").type("wrong_password");

    cy.get("#login-button").click();

    cy.get("[data-test='error']")
      .should("be.visible")
      .and("contain", "Username and password do not match");
  });

  it("should display message with username  required", () => {
    cy.get("#user-name").should('have.value',"");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
    cy.get("[data-test='error']")
      .should("be.visible")
      .and("contain", "Username is required");
  });

  it("should display message with password required", () => {
    cy.get("#user-name").type("standard_user");
    cy.get("#password");
    cy.get("#login-button").click();
    cy.get("[data-test='error']")
      .should("be.visible")
      .and("contain", "Password is required");
  });
});
