describe('create job', () => {
  it('test 1', () => {
    /* ==== Generated with Cypress Studio ==== */
    cy.visit('https://qa-account.simplifysandbox.net/');
    cy.get(':nth-child(1) > .pl_40').clear('a');
    cy.get(':nth-child(1) > .pl_40').type('admin');
    cy.get('.form-group > .mt-3').clear('A');
    cy.get('.form-group > .mt-3').type('Admin@Simplify');
    cy.get('.visibility-icon').click();
    cy.get('.btn_skyblue').click();
    cy.get('.position-relative > .ng-untouched').clear('b');
    cy.get('.position-relative > .ng-untouched').type('blue');
    cy.get('.c-tr.active > :nth-child(4) > .row > .col-8 > .cursor').click();
    /* ==== End Cypress Studio ==== */
  })
})