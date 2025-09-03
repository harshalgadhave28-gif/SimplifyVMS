import Login from "../PageObjects/LoginPageSimplify";

describe('Rate', () => {
    beforeEach(()=>{
        cy.login("admin","Admin@Simplify")
        cy.get("input[placeholder='Search..']").type('Hansen, Schmitt and Hickle');
        cy.contains("p.truncate-text.blue-text.cursor-pointer.d-inline-block.text-nowrap.ng-star-inserted[placement*='top']" , "Hansen, Schmitt and Hickle").click()
        cy.get('body app-root button:nth-child(2)').click();
    })

  it('Create Rate',()=>{
    cy.get(':nth-child(9) > .d-flex > .px-2').click();
    cy.get(':nth-child(5) > .sub-item > .mt-2 > .nested-menu-item > .d-flex').click();
    cy.get('.c-btn-primary-medium-left-icon').click();
    // rate type names
    const ratess= new Login ();
    const ratesName = ratess.RateNames();
    cy.get("input[placeholder='Rate Type Name']").type(ratesName)
    // rate type categoury
    cy.selectRandomOption(
        ".ng-select-container"
    )
    cy.get('.ng_select_rad_none > .ng-select-searchable > .ng-select-container').click()
    cy.get('.ng-option-label.ng-star-inserted').click()

    // defferntial
    const differntal= (Math.random()*10);
    cy.get("input[placeholder='0.00']").clear().type(differntal.toString());

    cy.get('div.ng-star-inserted > .btn').click();
})



})

