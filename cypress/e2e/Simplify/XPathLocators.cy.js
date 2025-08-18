

describe ('XpathLocators',()=>{
    it('find no of product',()=>{
        cy.visit("https://selectorshub.com/xpath-practice-page/")
        cy.xpath("userform").should('have.length',6)

    })
})