    describe ("Assartion demo",()=>{

        it("Implicite Assartion",()=>{
            cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
            // should and  implicite assartion
            // include, eq, contain, is a keyword 
            // url use to visite
            // cy.url().should('include','orangehrmlive.com')
            // cy.url().should('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
            // cy.url().should('contain','orangehrm')


            // cy.url().should('include','orangehrmlive.com')
            // .should('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
            // .should('contain','orangehrm')

            // use of and keyword

            cy.url().should('include','orangehrmlive.com')
            .and('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
            .and('contain','orangehrm')
            .and('not.contain','green')

            // cy.tital().should('include','Orange')
            // .and('eq','OrangeHRM')
            // .and('contain','HRM')

            cy.get('.orangehrm-login-branding > img').should('be.visible')
            .and('exist')

            cy.get("input[placeholder='Username']").type("Admin") //    provide a value into the input box
            // have.value is a parameter  
            cy.get("input[placeholder='Username']").should("have.value",'Admin')  // it is a value check 
        })


        it("Explicite Assartion",()=>{
            cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
            cy.get("input[placeholder='Username']").type("Admin")   
            cy.get("input[placeholder='Password']").type("admin123") 
            cy.get("button[type='submit']").click()  
            // username 
            let expName="Mr Y";
            cy.get(".oxd-userdropdown-name").then((x)=>{
                let actName=x.text()


                // BDD Style
               expect (actName).to.equal(expName)
            //    expect (actName).to.not.equal(expName)

            //    tdd style
            assert.equal(actName,expName)
            assert.not.equal(actName,expName)

            })
        })
    })