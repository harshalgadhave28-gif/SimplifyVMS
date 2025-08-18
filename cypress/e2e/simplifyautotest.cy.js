describe('simplify auto tests', () => {
  it('test 1', () => {
    /* ==== Generated with Cypress Studio ==== */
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
    // cy.get('.c-tr.active > :nth-child(1) > .truncate-text').click();
    // cy.get('.p-0 > .d-flex > :nth-child(1)').click();
    /* ==== End Cypress Studio ==== */
  })
   it('test 2', () => {
    /* ==== Generated with Cypress Studio ==== */
    cy.log("test 2 is started");  
    cy.visit('https://qa-account.simplifysandbox.net/');
    cy.log("test 1 is navigated simplify side");
    cy.get(':nth-child(1) > .pl_40').clear('a');
    cy.get(':nth-child(1) > .pl_40').type('admin');
    cy.get('.form-group > .mt-3').clear('A');
    cy.get('.form-group > .mt-3').type('Admin@Simplify');
    cy.get('.visibility-icon').click();
    cy.get('.btn_skyblue').click();
    cy.log("test 2 is completed");
    })
})