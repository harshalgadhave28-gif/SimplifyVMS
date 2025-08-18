describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://qa-account.simplifysandbox.net/self-configuration/program-details?id=0ae81626-dbda-4bee-b7ec-9a0aa5c63f3d')
    cy.log("test 1 is started");
    cy.visit('https://qa-account.simplifysandbox.net/'); 
    cy.log("test 1 is navigated simplify side");
    cy.get(':nth-child(1) > .pl_40').clear('a');
    cy.get(':nth-child(1) > .pl_40').type('admin');
    cy.get('.form-group > .mt-3').clear('A');
    cy.get('.form-group > .mt-3').type('Admin@Simplify');
    cy.get('.visibility-icon').click();
    cy.get('.btn_skyblue').click();
    cy.log("test 1 is completed");
    cy.wait(2000); // Wait 2 seconds
    cy.get('.c-btn > .d-none').click();
    cy.get('#inputName').type('harsh'); 
    // cy.get('.form-group > .mt-3').click('Stonebridge National Distribution');
    // cy.get("#mySide").type("Program") ;
    // cy.get(["btn btn_light border_0 table_color2 fs_13 font_w_med ng-star-inserted"]).click()
  })
})