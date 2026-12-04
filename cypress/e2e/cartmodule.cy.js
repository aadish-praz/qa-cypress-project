// Cart Module Tests

describe("sauce Demo Cart module Test", () => {
  beforeEach(() => {
    cy.visit("https://www.saucedemo.com");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
    cy.url().should("include", "/inventory.html");
  });

  //  Adding single product to cart and verify the Badge Count
  it("Should successfully add a product to the cart", () => {
    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .should("have.text", "Add to cart");

    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .click();

    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .should("have.text", "Remove");

    cy.get(".shopping_cart_badge").should("be.visible").and("have.text", "1");
  });

  // Adding Multiple Product to cart and verify the Badge Count

  it("Should successfully add multiple products to the cart", () => {
    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .should("have.text", "Add to cart");
    cy.contains(".inventory_item", "Sauce Labs Bike Light")
      .find("button")
      .should("have.text", "Add to cart");
    cy.contains(".inventory_item", "Sauce Labs Bolt T-Shirt")
      .find("button")
      .should("have.text", "Add to cart");

    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .click();
    cy.contains(".inventory_item", "Sauce Labs Bike Light")
      .find("button")
      .click();
    cy.contains(".inventory_item", "Sauce Labs Bolt T-Shirt")
      .find("button")
      .click();

    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .should("have.text", "Remove");
    cy.contains(".inventory_item", "Sauce Labs Bike Light")
      .find("button")
      .should("have.text", "Remove");
    cy.contains(".inventory_item", "Sauce Labs Bolt T-Shirt")
      .find("button")
      .should("have.text", "Remove");

    cy.get(".shopping_cart_badge").should("be.visible").and("have.text", "3");
  });

  // Verify Cart Contents and Product Details

  it("Should successfully show the Cart Contents and Product Details", () => {
    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .should("have.text", "Add to cart");
    cy.contains(".inventory_item", "Sauce Labs Bike Light")
      .find("button")
      .should("have.text", "Add to cart");
    cy.contains(".inventory_item", "Sauce Labs Bolt T-Shirt")
      .find("button")
      .should("have.text", "Add to cart");

    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .click();
    cy.contains(".inventory_item", "Sauce Labs Bike Light")
      .find("button")
      .click();
    cy.contains(".inventory_item", "Sauce Labs Bolt T-Shirt")
      .find("button")
      .click();

    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");

    cy.get(".cart_item").should("contain.text", "Sauce Labs Backpack");
    cy.get(".cart_item").should("contain.text", "Sauce Labs Bike Light");
    cy.get(".cart_item").should("contain.text", "Sauce Labs Bolt T-Shirt");

    cy.get(".cart_item").should("contain.text", "$29.99");
    cy.get(".cart_item").should("contain.text", "$9.99");
    cy.get(".cart_item").should("contain.text", "$15.99");
  });

  // TC022 - Verify Cart Contents and Product Details

  it("should successfully show cart contents and correct product details", () => {
    // Step 1: Verify initial button states
    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .should("have.text", "Add to cart");

    cy.contains(".inventory_item", "Sauce Labs Bike Light")
      .find("button")
      .should("have.text", "Add to cart");

    cy.contains(".inventory_item", "Sauce Labs Bolt T-Shirt")
      .find("button")
      .should("have.text", "Add to cart");

    // Step 2: Add three products to cart
    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .click();

    cy.contains(".inventory_item", "Sauce Labs Bike Light")
      .find("button")
      .click();

    cy.contains(".inventory_item", "Sauce Labs Bolt T-Shirt")
      .find("button")
      .click();

    // Step 3: Navigate to cart
    cy.get(".shopping_cart_link").click();

    cy.url().should("include", "/cart.html");

    // Step 4: Verify exactly three cart items
    cy.get(".cart_item").should("have.length", 3);

    // Step 5: Verify product names and their corresponding prices

    cy.contains(".cart_item", "Sauce Labs Backpack")
      .find(".inventory_item_price")
      .should("have.text", "$29.99");

    cy.contains(".cart_item", "Sauce Labs Bike Light")
      .find(".inventory_item_price")
      .should("have.text", "$9.99");

    cy.contains(".cart_item", "Sauce Labs Bolt T-Shirt")
      .find(".inventory_item_price")
      .should("have.text", "$15.99");
  });

  // TC023 - Remove Products from the Shopping Cart

  it("Should remove the products from the Shopping Cart", () => {
    // Step 1: Verify initial button states
    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .should("have.text", "Add to cart");

    cy.contains(".inventory_item", "Sauce Labs Bike Light")
      .find("button")
      .should("have.text", "Add to cart");

    cy.contains(".inventory_item", "Sauce Labs Bolt T-Shirt")
      .find("button")
      .should("have.text", "Add to cart");

    // Step 2: Add three products to cart
    cy.contains(".inventory_item", "Sauce Labs Backpack")
      .find("button")
      .click();

    cy.contains(".inventory_item", "Sauce Labs Bike Light")
      .find("button")
      .click();

    cy.contains(".inventory_item", "Sauce Labs Bolt T-Shirt")
      .find("button")
      .click();

    cy.get(".shopping_cart_link").click();

    cy.url().should("include", "/cart.html");

    cy.get(".cart_item").should("have.length", 3);

    cy.contains(".cart_item", "Sauce Labs Backpack").find("button").click();

    cy.get(".cart_item").should("have.length", 2);

    cy.contains(".cart_item", "Sauce Labs Backpack").should("not.exist");

    cy.contains(".cart_item", "Sauce Labs Bike Light").should("exist");

    cy.contains(".cart_item", "Sauce Labs Bolt T-Shirt").should("exist");

    cy.contains(".cart_item", "Sauce Labs Bike Light")
      .find(".inventory_item_price")
      .should("have.text", "$9.99");

    cy.contains(".cart_item", "Sauce Labs Bolt T-Shirt")
      .find(".inventory_item_price")
      .should("have.text", "$15.99");
  });
});
