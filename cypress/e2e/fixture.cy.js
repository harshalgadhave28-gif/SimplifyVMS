describe('MyTestSuite', () => {
//   it('Fixtures Demo Test',()=>{
//     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

//     cy.fixture('orangehrm').then((data)=>{

//     cy.get("input[placeholder='Username']").type(data.username)
//     cy.get("input[placeholder='Password']").type(data.password)
//     cy.get("button[type='submit']").click()
//     cy.get('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module')
//     .should('have.text',data.expected);
//     })


//   })
let userdata;
  before(()=>{
    cy.fixture('orangehrm').then((data)=>{
        userdata=data;
    })

    // Test case 
    it('fixture data demo',()=>{
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get("input[placeholder='Username']").type(userdata.username)
    cy.get("input[placeholder='Password']").type(userdata.password)
    cy.get("button[type='submit']").click()
    cy.get('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module')
    .should('have.text',userdata.expected)

    })

    
  })

})
