import { faker } from "@faker-js/faker";
import Login from "../PageObjects/LoginPageSimplify";
Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})

describe('Job', () => {

    beforeEach(()=>{
        cy.login("admin","Admin@Simplify")
        cy.get("input[placeholder='Search..']").type('Hansen, Schmitt and Hickle');
        cy.contains("p.truncate-text.blue-text.cursor-pointer.d-inline-block.text-nowrap.ng-star-inserted[placement*='top']" , "Hansen, Schmitt and Hickle").click()
        cy.get('body app-root button:nth-child(2)').click();
    })

    it.skip('Qualification type',()=>{
        cy.get(':nth-child(10) > .d-flex > .px-2').click();
        cy.get(':nth-child(6) > .sub-item > .mt-2 > .nested-menu-item > .d-flex').click();
        cy.get('.c-btn-primary-medium-left-icon').click();

        // qualificaion type 
        const conname= new Login();
        const qnames= conname.qualification();
        cy.get('.col-md-12 > :nth-child(2) > .form-group > .form-control').type(qnames)

        // qualification code 
        const qualificaioncode = Math.floor(Math.random()*9000).toString();
        cy.get(':nth-child(2) > .col-lg-12 > .form-control').type(qualificaioncode);
        cy.get('.h_108 > .btn').click();
  })

  it.only('job creation',()=>{
    cy.get(':nth-child(10) > .d-flex > .px-2').click();
    cy.get(':nth-child(7) > .sub-item > .mt-2 > .nested-menu-item > .d-flex').click();
    cy.get('.c-btn-primary-medium-left-icon').click();
    const titlees= new Login();
    const uniqueTitle = titlees.JobTitle(); 
    cy.get('.w_100 > #Title').type(uniqueTitle); // e.g., "Lorin Calinox"
    
    cy.codesn().then((code) => {
  cy.log(code);
  cy.get('.w_100 > .form-group > #Title').type(code);
});


  })

})
