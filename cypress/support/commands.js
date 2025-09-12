// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

/// <reference types="cypress" />

/// <reference types="cypress-xpath" />

// Cypress.Commands.add('getIframe',(iframe)=>{
//     const iframe=cy.get("#mce_0_ifr")
//         .its('0.contentDocument.body') // for document part
//         .should('be.visible')
//         .then(cy.wrap);

// })

Cypress.Commands.add('clickLink', (label) => {
  cy.get('a').contains(label).click()
})


Cypress.Commands.add("login",(username,password)=>{
  cy.visit("https://qa-account.simplifysandbox.net/");
  cy.get("input[placeholder='Enter Your Email Address Or Username']").type(username)
  cy.get("input[placeholder='Enter Your Password']").type(password)
  cy.get(".btn_skyblue.w-100.align-items-center").click();
});

Cypress.Commands.add("logout",()=>{
  cy.get(".text-white.fs_12").click({force:true}).
  cy.get(".action_item.text-start").click();
  cy.get(".button.yes.text-center.cursor.color_white_original").click();
});

Cypress.Commands.add("SelectRandomDate",($dates)=>{
  const totaldates= $dates.length;
  const randomdate = Math.floor(Math.random()*totaldates);
  cy.wrap($dates.eq(randomdate)).click();
})

Cypress.Commands.add('selectRandomOption', (dropdownSelector, optionSelector = "div[role='option']") => {
  cy.get(dropdownSelector).click();
  cy.get(optionSelector).then($options => {
    cy.wrap($options[Cypress._.random($options.length - 1)]).click();
  });

  Cypress.Commands.add('uniqueEmail', () => {
  const email = `harshalgadhave37+${Date.now()}@gmail.com`;
  return cy.wrap(email);  
});

Cypress.Commands.add('codesn',()=>{
  const codeE= Math.floor(Math.random()*1000).toString();
  return cy.wrap(codeE);
})



});