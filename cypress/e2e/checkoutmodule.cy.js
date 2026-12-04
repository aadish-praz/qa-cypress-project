describe("Sauce Demo Checkout Module", () => {
  beforeEach(() => {
    cy.visit("https://www.saucedemo.com");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
    cy.url().should("include", "/inventory.html");
  });

  //   Navigate to the Chekcout Information

  it("Should successfully navigate to the checkout Information", () => {
    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .click();

    cy.get(".shopping_cart_link").click();

    cy.contains(".cart_item", "Sauce Labs Backpack").should("exist");

    cy.get('[data-test="checkout"]').click();

    cy.url().should("include", "/checkout-step-one.html");

    cy.get('[data-test="firstName"]').should("be.visible");
    cy.get('[data-test="lastName"]').should("be.visible");
    cy.get('[data-test="postalCode"]').should("be.visible");
  });

  //   Checkout required field Validation

  it("Should Show Checkout required field Validation", () => {
    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .click();

    cy.get(".shopping_cart_link").click();

    cy.contains(".cart_item", "Sauce Labs Backpack").should("exist");

    cy.get('[data-test="checkout"]').click();

    cy.url().should("include", "/checkout-step-one.html");

    cy.get('[data-test="firstName"]').should("be.visible");
    cy.get('[data-test="lastName"]').should("be.visible");
    cy.get('[data-test="postalCode"]').should("be.visible");

    cy.get(".submit-button").click();

    cy.get('[data-test="error"]').contains("First Name is required");
  });

  //  Submit Valid Checkout Information

  it("Submit Valid Checkout Information", () => {
    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .click();

    cy.get(".shopping_cart_link").click();

    cy.contains(".cart_item", "Sauce Labs Backpack").should("exist");

    cy.get('[data-test="checkout"]').click();

    cy.url().should("include", "/checkout-step-one.html");

    cy.get('[data-test="firstName"]').type("Hero");
    cy.get('[data-test="lastName"]').type("Hero");
    cy.get('[data-test="postalCode"]').type("4400");
    cy.get(".submit-button").click();

    cy.url().should("include", "/checkout-step-two.html");
    cy.get(".title").should("contain.text", "Overview");
  });

  //   Verify Checkout Overview

  it("Should verify Checkout Overview", () => {
    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .click();

    cy.contains(".inventory_item", "Sauce Labs Bike Light")
      .find("button")
      .click();

    cy.get(".shopping_cart_link").click();

    cy.get(".cart_item").should("have.length", 2);
    cy.contains(".cart_item", "Sauce Labs Backpack").should("exist");
    cy.contains(".cart_item", "Sauce Labs Bike Light").should("exist");

    cy.contains(".cart_item", "Sauce Labs Backpack")
      .find(".inventory_item_price")
      .should("have.text", "$29.99");

    cy.contains(".cart_item", "Sauce Labs Bike Light")
      .find(".inventory_item_price")
      .should("have.text", "$9.99");

    cy.get('[data-test="checkout"]').click();

    cy.url().should("include", "/checkout-step-one.html");

    cy.get('[data-test="firstName"]').type("Hero");
    cy.get('[data-test="lastName"]').type("Hero");
    cy.get('[data-test="postalCode"]').type("4400");
    cy.get(".submit-button").click();

    cy.url().should("include", "/checkout-step-two.html");
    cy.get(".title").should("contain.text", "Overview");

    cy.get(".summary_info_label").should("contain", "Payment Information");
    cy.get(".summary_info_label").should("contain", "Shipping Information");
  });

  // Verify Checkout Price Calculation

  it("Should verify Checkout Price Calculation", () => {
    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .click();

    cy.contains(".inventory_item", "Sauce Labs Bike Light")
      .find("button")
      .click();

    cy.get(".shopping_cart_link").click();

    cy.get(".cart_item").should("have.length", 2);
    cy.contains(".cart_item", "Sauce Labs Backpack").should("exist");
    cy.contains(".cart_item", "Sauce Labs Bike Light").should("exist");

    cy.contains(".cart_item", "Sauce Labs Backpack")
      .find(".inventory_item_price")
      .should("have.text", "$29.99");

    cy.contains(".cart_item", "Sauce Labs Bike Light")
      .find(".inventory_item_price")
      .should("have.text", "$9.99");

    cy.get('[data-test="checkout"]').click();

    cy.url().should("include", "/checkout-step-one.html");

    cy.get('[data-test="firstName"]').type("Hero");
    cy.get('[data-test="lastName"]').type("Hero");
    cy.get('[data-test="postalCode"]').type("4400");
    cy.get(".submit-button").click();

    cy.url().should("include", "/checkout-step-two.html");
    cy.get(".title").should("contain.text", "Overview");

    cy.get(".summary_info_label").should("contain", "Payment Information");
    cy.get(".summary_info_label").should("contain", "Shipping Information");

    cy.get(".summary_subtotal_label").should("contain.text", "$39.98");
    cy.get(".summary_tax_label").should("contain.text", "$3.20");
    cy.get(".summary_total_label").should("contain.text", "$43.18");
  });

  // Cancel Checkout
  it("Cancel Checkout Redirection", () => {
    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .click();

    cy.contains(".inventory_item", "Sauce Labs Bike Light")
      .find("button")
      .click();

    cy.get(".shopping_cart_link").click();

    cy.get(".cart_item").should("have.length", 2);
    cy.contains(".cart_item", "Sauce Labs Backpack").should("exist");
    cy.contains(".cart_item", "Sauce Labs Bike Light").should("exist");

    cy.contains(".cart_item", "Sauce Labs Backpack")
      .find(".inventory_item_price")
      .should("have.text", "$29.99");

    cy.contains(".cart_item", "Sauce Labs Bike Light")
      .find(".inventory_item_price")
      .should("have.text", "$9.99");

    cy.get('[data-test="checkout"]').click();

    cy.url().should("include", "/checkout-step-one.html");

    cy.get('[data-test="firstName"]').type("Hero");
    cy.get('[data-test="lastName"]').type("Hero");
    cy.get('[data-test="postalCode"]').type("4400");
    cy.get(".submit-button").click();

    cy.url().should("include", "/checkout-step-two.html");
    cy.get(".title").should("contain.text", "Overview");

    cy.get("#cancel").click();
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("contain.text", "Products");

    cy.get(".shopping_cart_link").click();

    cy.get(".cart_item").should("have.length", 2);

    cy.contains(".cart_item", "Sauce Labs Backpack").should("exist");

    cy.contains(".cart_item", "Sauce Labs Bike Light").should("exist");
  });


  // TC030 - Complete the Order Successfully

it("Should successfully complete the order", () => {

    // Add product
    cy.contains(".inventory_item", "Sauce Labs Backpack")
        .find("button")
        .click();

    // Open cart and proceed to checkout
    cy.get(".shopping_cart_link").click();

    cy.get(".cart_item").should("have.length", 1);

    cy.get('[data-test="checkout"]').click();

    // Enter customer information
    cy.get('[data-test="firstName"]').type("Hero");
    cy.get('[data-test="lastName"]').type("Hero");
    cy.get('[data-test="postalCode"]').type("4400");

    cy.get("#continue").click();

    // Verify checkout overview
    cy.url().should("include", "/checkout-step-two.html");

    cy.get(".title").should("contain.text", "Overview");

    cy.contains(".cart_item", "Sauce Labs Backpack")
        .should("exist");

    // Finish order
    cy.get("#finish").click();

    // Verify successful order completion
    cy.url().should("include", "/checkout-complete.html");

    cy.get(".complete-header")
        .should("be.visible")
        .and("contain.text", "Thank you for your order!");

});
});
