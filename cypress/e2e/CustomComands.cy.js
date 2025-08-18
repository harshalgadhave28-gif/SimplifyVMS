describe('custom commands', () => {
  it('handaling links',()=>{

    cy.visit("https://practice.expandtesting.com/")
    // cy.get(".btn.btn-primary.py-sm-2.px-sm-3.rounded-pill.me-3").click()

    // by using custom command
    cy.clickLink("'btn btn-primary py-sm-2 px-sm-3 rounded-pill me-3'")
    cy.get(".title.dot").should('have.text','Practice Test Cases')

  })
})
