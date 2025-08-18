describe ("Check UI Elemeent",()=>{
    // it("checking radio buttons",()=>{
    //     cy.visit("https://testautomationpractice.blogspot.com/")
    //     // query element assaction
    //     // visibality of radio button
    //     cy.get("input#male").should('be.visible')
    //     cy.get("input#female").should('be.visible') 
    //     // selecting radio buttons 
    //     cy.get("input#male").check().should('be.checked') // check is user for clicked or select on the field 
    //     cy.get("input#female").should('not.be.checked') 

    //     cy.get("input#female").check().should('be.checked') // check is user for clicked or select on the field 
    //     cy.get("input#male").should('not.be.checked') 

    //     })


        it("checking radio buttons",()=>{
        cy.visit("https://testautomationpractice.blogspot.com/")
        // query element assaction
        // visibality of radio button
        // visibility of the check box 
        // cy.get("input#sunday").should('be.visible')
        /// selecting single check box sunday
        // cy.get("input#sunday").check().should('be.checked')
        // unselct check box
        // cy.get("input#sunday").uncheck().should('not.be.checked')
        // cy.get("input.form-check-input[type$='checkbox']").check().should('be.checked')
        // cy.get("input.form-check-input[type$='checkbox']").uncheck().should('not.be.checked')

        // first check box
        cy.get("input.form-check-input[type$='checkbox']").first().check()
        cy.get("input.form-check-input[type$='checkbox']").last().check()



        })

})