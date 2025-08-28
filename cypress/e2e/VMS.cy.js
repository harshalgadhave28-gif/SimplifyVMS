describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://example.cypress.io')
  })

  /* ==== Test Created with Cypress Studio ==== */
  it('Save', function() {
    /* ==== Generated with Cypress Studio ==== */
    cy.visit('https://qa-account.simplifysandbox.net/');
    cy.get(':nth-child(1) > .pl_40').clear('A');
    cy.get(':nth-child(1) > .pl_40').type('admin');
    cy.get(':nth-child(1) > .col-12').click();
    cy.get('.form-group > .mt-3').clear('A');
    cy.get('.form-group > .mt-3').type('Admin@Sijmplify');
    cy.get('.visibility-icon').click();
    cy.get('.form-group > .mt-3').click();
    cy.get('.form-group > .mt-3').clear('Admin@Simplify');
    cy.get('.form-group > .mt-3').type('Admin@Simplify');
    cy.get('.form-group > .mt-3').click();
    cy.get('.btn_skyblue').click();
    cy.get('.position-relative > .ng-untouched').clear('s');
    cy.get('.position-relative > .ng-untouched').type('Ha');
    cy.get('.c-tbody > :nth-child(1) > :nth-child(1) > .truncate-text').click();
    cy.get('.p-0 > .d-flex > :nth-child(2)').click();
    cy.get(':nth-child(5) > .sub-item > .mt-2 > .nested-menu-item > .d-flex > .p-element').click();
    cy.get('.c-btn-primary-medium-left-icon').click();
    cy.get('.form-control').clear('w');
    cy.get('.form-control').type('workflow');
    cy.get(':nth-child(1) > .ng-select-optional > .ng-select-container > .ng-value-container > .ng-input > input').click();
    cy.get('#aa4d18cd4687-3').click();
    cy.get('.mt_23').click();
    cy.get(':nth-child(2) > .ng-select-optional > .ng-select-container > .ng-value-container > .ng-input > input').click();
    cy.get('#a35b4eea096a-1').click();
    cy.get(':nth-child(3) > .ng-select-optional > .ng-select-container > .ng-value-container > .ng-input > input').click();
    cy.get('#a9e17ff5925b-0').click();
    cy.get('.p_24 > :nth-child(4)').click();
    cy.get('.border_right_rad_none > .d-flex').click();
    cy.get('.p-checkbox-box').click();
    cy.get('.col-md-4 > .form-group > .ng-select-searchable > .ng-select-container > .ng-value-container > .ng-input > input').click();
    cy.get('#ae3812437187-2 > .ng-option-label').click();
    cy.get('.w-100 > .ng-select-container').click();
    cy.get('.w-100 > .ng-select-container > .ng-value-container > .ng-input').click();
    cy.get('.form-group-row > .row').click();
    /* ==== End Cypress Studio ==== */
  });
})