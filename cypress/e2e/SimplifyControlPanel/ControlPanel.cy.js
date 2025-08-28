import Login from "../PageObjects/LoginPageSimplify"
import { fa, Faker, faker } from '@faker-js/faker';
// import cypress from "cypress";
import 'cypress-file-upload';
Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})

describe('Control Panel', () => {
  beforeEach(() => {
    // cy.visit('https://qa-account.simplifysandbox.net/');
    // const lnt=new Login();
    // lnt.SetUsername("admin");
    // lnt.SetPassword("Admin@Simplify"); 
    // lnt.ClickSubmit(); 
      cy.login("admin","Admin@Simplify");

    });

   // this tast case is for creating client 
   it('validating the name',()=>{
   cy.get("li[class='header-text fs_12 mb_0'] a").should('be.visible').wait(5000)
   })
      // creating client with ulternative unique names 
   it('creating client',()=>{
    cy.get(':nth-child(3) > .nested-menu-item > .cursor')
    .should('be.visible').click();  // click on client name

     cy.get("span[class='d-none d-md-flex']").click();

     // we use it faker for making multiple client names 
     const uniqueClientName = faker.company.name();
     cy.get('.col-12 > .ng-invalid').type(uniqueClientName);
     cy.get(".btn.btn_primary.d-flex.align-items-center.fs-16.btn").click();

   //   address country slectore 
     cy.get("ng-select[placeholder='Select Country'] div[class='ng-select-container']")
     .type("India")
     .click()
     cy.get(".btn.btn_primary.d-flex.align-items-center.fs-16.btn").contains('Save').click();
   })

   // for creting msp
   it('validaiong the msp',()=>{
      cy.get(':nth-child(2) > .nested-menu-item').should('be.visible').click()
      cy.get("span[class='d-none d-md-flex']").should('have.text',' Create New').click();
      cy.get("input[placeholder='MSP Organization Name']").click()

      // typing msp names 
      const mspName = faker.company.name();
      cy.get("input[placeholder='MSP Organization Name']").type(mspName);

      // image upload
      const imagefile = 'nature.jpg'
      cy.get('#fileInput').attachFile(imagefile).wait(7000); 
      cy.get(".btn.btn_primary.d-flex.align-items-center.fs-16.btn").click();

      // country address 
      cy.get("ng-select[placeholder='Select Country'] div[class='ng-select-container']")
     .type("India")
     .click()
     cy.get(".btn.btn_primary.d-flex.align-items-center.fs-16.btn").contains('Save').click();

   })

   it('validating the vendor',()=>{
      //  visite vendor
      cy.get(':nth-child(4) > .nested-menu-item').click();
      cy.get('.c-btn.c-btn-primary-medium-left-icon.mr_8.d-flex.align-items-center.ng-star-inserted').click();
      // upload image
      const imagefile1='nature.jpg'
      cy.get('#fileInput').attachFile(imagefile1).wait(7000);
      //  vendor names 
      const vendorName= faker.company.name();
      cy.get("input[placeholder='Vendor Organization Name']").type(vendorName);
      // adding number code 
      const vendorCode = Math.floor(1000 + Math.random() * 9000).toString();
      cy.get('input[placeholder="Enter Vendor Code"]').type(vendorCode);

      cy.get('.btn.btn_primary.d-flex.align-items-center.fs-16.btn').click();
      // dropodown value
      cy.get("ng-select[placeholder='Select Country'] div[class='ng-select-container']")
     .type("India")
     .click()
     cy.get(".btn.btn_primary.d-flex.align-items-center.fs-16.btn").contains('Save').click();
   })


   it('Program Creation',()=>{
      cy.get('body > app-root:nth-child(1) > router-outlet:nth-child(2) > app-control-panel:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > app-control-panel-sidebar:nth-child(1) > nav:nth-child(1) > ul:nth-child(2) > div:nth-child(1) > ul:nth-child(1) > li:nth-child(1) > div:nth-child(1) > span:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)').click()
      cy.get('.c-btn.c-btn-primary-medium-left-icon.mr_8.d-flex.align-items-center.ng-star-inserted').click()
      cy.get("ng-select[placeholder='Choose Client'] div[class='ng-select-container']").click()  // click for creating client
      
      // Getting dropdown value 
      cy.get("div[role='listbox']").then($options => {
     const randomIndex = Math.floor(Math.random() * $options.length);
     cy.wrap($options[randomIndex]).wait(5000).click();
      }); 
       
      // program name 
      const programName=faker.company.name();
      cy.get('#inputName').type(programName);

      // program code 
      const programcode = Math.floor(1000+Math.random()* 9000).toString();
      cy.get('#inputNumber').type(programcode)

      // effective date
      cy.get('#icondisplay').click()
      cy.get('#pn_id_1_panel').then($dates => {
         const randomIndex1= Math.floor(Math.random()*$dates.length);
         cy.wrap($dates[randomIndex1]).click();

         // program type
       cy.get('#select2 > .ng-select-container').click();
       cy.get('[class="ng-option ng-option-marked ng-star-inserted"]').click();
       cy.get('.btn.btn_primary.mt-4.mr-3').click();
       cy.get('.btn_secondary').click();
      })
       })

      // bulk upload data 
      it('bulk upload data',()=>{
         cy.get(':nth-child(6) > .nested-menu-item').click();
         cy.get("h3[class='fs-18 font_w_bold mb-0'] span").should('contain','Upload');
         cy.get('.text-primary.font-weight-medium.cursor-pointer').click()
         // upload document 
         const image2= 'industry.csv'
         cy.get("span[class='fs_14 mt-2'] span:nth-child(1)").attachFile(image2).wait(5000);
         cy.get("button[type='submit']").click();

         
      })

})
