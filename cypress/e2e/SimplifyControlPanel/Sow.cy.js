import Login from "../PageObjects/LoginPageSimplify";
Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})

describe('Sows', () => {
     beforeEach(()=>{
        cy.login("admin","Admin@Simplify")
        cy.get("input[placeholder='Search..']").type('Hansen, Schmitt and Hickle');
        cy.contains("p.truncate-text.blue-text.cursor-pointer.d-inline-block.text-nowrap.ng-star-inserted[placement*='top']" , "Hansen, Schmitt and Hickle").click()
        cy.get('body app-root button:nth-child(2)').click();
    })
    
  it('Sow Template', ()=>{
    cy.get(':nth-child(11) > .d-flex > .px-2').click();  // sows
    cy.get('.nested-menu-item > .d-flex').click();
    cy.get('.c-btn-primary-medium-left-icon').click();

    cy.selectRandomOption(   // sow template 
        '.ng-select-container'
    )
    const sows= new Login();   // sow template title 
    const sowst= sows.SowTemplate();
    cy.get(':nth-child(2) > .form-control').type(sowst);

    cy.get('.mb_16 > .checkbox_wrapper_17 > label.ng-tns-c1474991318-5').click()
    cy.get('.p_12 > .btn').click();

    cy.get('.border_bottom > .btn').wait(9000).click();
      
  })
})
