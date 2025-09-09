import Login from "../PageObjects/LoginPageSimplify";

describe('Rate', () => {

    beforeEach(()=>{
        cy.login("admin","Admin@Simplify")
        cy.get("input[placeholder='Search..']").type('Hansen, Schmitt and Hickle');
        cy.contains("p.truncate-text.blue-text.cursor-pointer.d-inline-block.text-nowrap.ng-star-inserted[placement*='top']" , "Hansen, Schmitt and Hickle").click()
        cy.get('body app-root button:nth-child(2)').click();
    })

  it('Rate Config',()=>{
        cy.get(':nth-child(9) > .d-flex > .px-2').click();
        cy.get(':nth-child(6) > .sub-item > .mt-2 > .nested-menu-item > .d-flex').click()
        cy.get('.c-btn-primary-medium-left-icon').click();
        const confg= new Login ();
        const configggs= confg.RateConfig ();
        cy.get('.form-control').type(configggs);
        cy.get('.border_right_rad_none > .d-flex').click();
        cy.get('.p-checkbox-box').click();
        cy.get('.header_shadow > .btn').click();
        
  })
})
