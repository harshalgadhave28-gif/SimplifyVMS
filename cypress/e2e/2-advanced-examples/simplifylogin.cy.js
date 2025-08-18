
describe('Client testcase', () => {
    beforeEach(()=>{
      cy.visit('https://qa-account.simplifysandbox.net/')
      cy.get(':nth-child(1) > .pl_40').type('admin')
      cy.get('.form-group > .mt-3').type('Admin@Simplify')
      cy.get('.btn_skyblue').click()
      cy.get('.c-btn-primary-medium-left-icon').click()   //click on create new program button

    })
   it.only('TC_CLIENT_01',()=>{
    cy.get('.back_icon_bg > .material-icons').click() // click on back arrow
    cy.get('div > .fs_18').should('be.visible')  // program heading is visible 
    cy.get('.small > span') // records are visible
    cy.get('#action').click()  // click on action button
    cy.get('.position-relative > .ng-untouched').click().type('Rockman Industries')//program name
    // cy.get('[title="Program"] > .truncate-text').click()
    // cy.get('.col-sm-8 > .cursor').click()

  })

  it.only('TC_CLIENT_02',()=>{
    cy.get('.pt_32 > .mb-2').should('be.visible')  // create new program heading is visible
    cy.get('.f-title').should('be.visible')  // program details as a heading visible 
    // cy.get('.rounded-circle').select().click()  // logout button
    cy.get('.justify-content-between > :nth-child(2) > .btn').should('be.visible').click()  // click on + icon
    cy.get('.checkbox_wrapper_17 > label').should('be.visible').click() //click on active button
    cy.get(':nth-child(1) > .col-md-12 > .form-label').should('be.visible') // organization type
    cy.get('.col-md-12 > #inputName').should('be.visible') // organization type is client
    cy.get('.ng-invalid.ng-dirty > :nth-child(2) > :nth-child(1) > .ng-invalid').click().type('Tata Moters') // name:-tata moters client 
    cy.get('.col-auto > .btn').click() // continue button 
  }) 

    it.only('TC_CLIENT_03',()=>{
      cy.get('.li_style.subactive > .nested-menu-item').should('be.visible').click() // click on vendor organization 
      cy.get('.d_flex.align-items-center > .c-btn').should('be.visible').click() // click on create new button 
  })  
})
