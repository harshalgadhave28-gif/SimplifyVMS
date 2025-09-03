import Login from "../PageObjects/LoginPageSimplify"
Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})


describe('user', () => {
    beforeEach(()=>{
        cy.login("admin","Admin@Simplify");
        cy.get("input[placeholder='Search..']").type('Hansen, Schmitt and Hickle');
        cy.contains("p.truncate-text.blue-text.cursor-pointer.d-inline-block.text-nowrap.ng-star-inserted[placement*='top']" , "Hansen, Schmitt and Hickle").click()
        cy.get('body app-root button:nth-child(2)').click();
    })

  it('creating user',()=>{
    cy.get(':nth-child(8) > .d-flex > .px-2').click();   // click on user
    cy.get(':nth-child(4) > .sub-item > .mt-2 > .nested-menu-item > .d-flex').click();
    cy.get('.c-btn.c-btn-primary-medium-left-icon.mr_8.d-flex.align-items-center.ng-star-inserted').click();
//     cy.uniqueEmail().then((email) => {
//     cy.log(email);
//     cy.get("input[placeholder='Enter Email Address']").type(email);
//   });  
    const email = `harshalgadhave37+${Date.now()}@gmail.com`;  // emial
    cy.get("input[placeholder='Enter Email Address']").type(email);

    const names= new Login();   // firstname
    const fastname = names.FirstName();
    cy.get("input[placeholder='Enter First Name']").type(fastname);

    
  const lnames =new Login();    // lastname  
  const lastnamess= lnames.LastName();
  cy.get("input[placeholder='Enter Last Name']").type(lastnamess);

  cy.selectRandomOption(
    "ng-select[placeholder='Select Country'] div[class='ng-select-container']"
  )
     // enter phone number 
    const phone = Math.floor(1000000000 + Math.random() * 9000000000);
    cy.get("input[placeholder='Enter Phone Number']").type(phone);

    // user role 
    cy.get(':nth-child(15) > :nth-child(1) > .form-group > .ng-select-searchable > .ng-select-container > .ng-value-container > .ng-input > input').click();
    cy.get('.ng-option-label').click();

    cy.get(".btn.m_0.btn_success.bg_success.ng-star-inserted").click();
    
  })
  

})
