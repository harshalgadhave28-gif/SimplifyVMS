describe('handel dropdown',()=>{

    // it('dropdowon with select',()=>{
    //     cy.visit("https://www.zoho.com/commerce/free-demo.html")
    //     cy.get("#zcf_address_country")
    //     .select('Italy')
    //     .should('have.value','Italy')

    // })
    // auto suggester dropdown
    it.skip('auto suggest dropdown',()=>{
       cy.visit("https://www.wikipedia.org/")
       cy.get('#searchInput').type('Delhi')
       cy.get('.suggestion-title').contains('Delhi University').click()


    })

    it('Dynamic dropdown',()=>{
       cy.visit("https://www.google.com/")
       
       cy.get("input[name='q']").type('cypress automation tutorial')
       cy.wait(3000)
       cy.get('div.wM6W7d>span').should('have.length',13)

    //    dOM ELEMENT METHOD j query function 
       cy.get('div.wM6W7d>span').each(($el,indexe,$list)=>{
        if($el.text()=='cyprees automation'){
            cy.wrap($el).click()
        }
       })
       cy.get("input[name$='q']").should('have.value','cypress automation tutorial')

       

    })

})