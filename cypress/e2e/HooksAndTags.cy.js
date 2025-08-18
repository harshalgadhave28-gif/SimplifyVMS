// Some Hooks
// before 
// before each 
// after each 

describe('Hooks and Tags', () => {

    before(()=>{
        cy.log("******** lounch app********")

    })


    after(()=>{
        cy.log("*******close app**********")

    })


    beforeEach(()=>{

        cy.log("***** Login*******")
    })

    afterEach(()=>{
        cy.log(" log out from application")
    })



    it('search',()=>{
        cy.log("***** Searching******")
    })


    it('advance searching',()=>{
        cy.log("***** advanced searching******")
    })


    it('listing searching',()=>{
        cy.log("***** listing products******")
    })

})
