describe("sauce Demo Inventory Tests", () => {
  beforeEach(() => {
    cy.visit("https://www.saucedemo.com");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
  });

  //   TC005 - Inventory page Exists
  it("Should load inventory page after successful login", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
  });

  //   TC006 - Product Count on the Page
  it("Should match the product count", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_item").should("have.length", 6);
  });

  //   TC007 - Verify Product Names are Displayed

  it("Should verify if all Product names are Displayed", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_item_name").should("have.length", 6);
    cy.get(".inventory_item_name").each(($el) => {
      cy.wrap($el).should("not.be.empty");
    });
  });

  // TC008 - Verify Product Prices are Displayed

  it("Should verify if all product prices are displayed", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_item_price")
      .should("have.length", 6)
      .each(($el) => {
        cy.wrap($el).should("not.be.empty");
      });
  });

  //   TC009 - Verify Product Images.

  it("Should verify the product images being Displayed", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_item_img img")
      .should("have.length", 6)
      .each(($el) => {
        cy.wrap($el).should("be.visible");
      });
  });

  //  TC010 - Sort Products by price Low to High

  it("Should sort products low to high", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".product_sort_container").select("lohi");
  });

  // TC010 - Verify products are sorted by price(low to high)

  it("should sort products low to high", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".product_sort_container").select("lohi");

    cy.get(".inventory_item_price").then(($prices) => {
      const prices = [...$prices].map((el) => {
        return Number(el.innerText.replace("$", ""));
      });
      for (let i = 0; i < prices.length - 1; i++) {
        expect(prices[i]).to.be.at.most(prices[i + 1]);
      }
    });
  });

  //   TC11 - Verify products are sorted by price(high to Low)

  it("should sort products high to low andd verify their prices", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".product_sort_container").select("hilo");

    cy.get(".inventory_item_price").then(($prices) => {
      const prices = [...$prices].map((el) => {
        return Number(el.innerText.replace("$", ""));
      });

      for (let i = 0; i < prices.length - 1; i++) {
        expect(prices[i]).to.be.at.least(prices[i + 1]);
      }
    });
  });

  //   TC012 - Verify products are sorted by Name(A to Z)

  it("should sort products from A to Z alphabetically", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".product_sort_container").select("az");

    cy.get(".inventory_item_name").then(($names) => {
      const names = [...$names].map((el) => {
        return el.innerText;
      });

      expect(names.length).to.be.at.least(2);

      const expectedNames = [...names].sort((a, b) => {
        return a.localeCompare(b);
      });

      expect(names).to.deep.equal(expectedNames);
    });
  });

  // TC013 - Verify products are sorted by Name(Z to A)

  it("should sort products form Z to A", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".product_sort_container").select("za");

    cy.get(".inventory_item_name").then(($names) => {
      const names = [...$names].map((el) => {
        return el.innerText;
      });

      const expectedNames = [...names].sort((a, b) => {
        return b.localeCompare(a);
      });

      expect(names).to.deep.equal(expectedNames);
    });
  });

});
