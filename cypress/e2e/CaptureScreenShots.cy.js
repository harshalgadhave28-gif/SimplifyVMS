describe('mysuite', () => {
  it('capture screenshots and videos',()=>{
    cy.visit("https://www.opencart.com/")
    // cy.screenshot("homepage");
    // cy.wait(5000);
    // cy.get("img[alt='company-branding']").screenshot("");   

    // automaticaly capture sc and video capture on test fail
    cy.get("body > header:nth-child(3) > nav:nth-child(1) > div:nth-child(1) > div:nth-child(2) > ul:nth-child(1) > li:nth-child(2) > a:nth-child(1)").click()
    cy.get("div[class='container'] h1").should('ave.text',"OpenCart Demonstration")


  })
})
