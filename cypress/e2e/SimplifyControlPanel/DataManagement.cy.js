describe('Data Management', () => {

    beforeEach(()=>{
        cy.login("admin","Admin@Simplify")
        cy.get("input[placeholder='Search..']").type('Hansen, Schmitt and Hickle');
        cy.contains("p.truncate-text.blue-text.cursor-pointer.d-inline-block.text-nowrap.ng-star-inserted[placement*='top']" , "Hansen, Schmitt and Hickle").click()
        cy.get('body app-root button:nth-child(2)').click();
    })
  it('Custom Fild',() =>{
    cy.get(':nth-child(13) > .d-flex > .px-2').click();
    cy.get(':nth-child(9) > .sub-item > .mt-2 > .nested-menu-item > .d-flex').click().wait(5000);
    cy.selectRandomOption(
        ':nth-child(1) > app-smart-coloumn-filter.ng-star-inserted > .smart-Table > .header > .small > .ng-select-container'
    )
  })
})
