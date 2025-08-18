import 'cypress-iframe'

describe('handaling iframes', () => {
//   it.skip('approch1',()=>{
//     cy.visit('https://the-internet.herokuapp.com/iframe')


//     const iframe=cy.get("#mce_0_ifr")
//         .its('0.contentDocument.body') // for document part
//         .should('be.visible')
//         .then(cy.wrap)  // writen the frame        
//         // iframe.contains("Your content goes here.{ctrl+a}");

//         cy.get("[aria-label='Bold']").click()



//   })  

//   // approch 2 by using customize command

//   it.skip('approch2',()=>{
//     cy.visit('https://the-internet.herokuapp.com/iframe')
//         cy.getIframe("#mce_0_ifr")  

//         cy.get("[aria-label='Bold']").click()


//   })


  // aproch 3 by using cypress iframe plugin

//   it('approch3',()=>{
//     cy.visit('https://the-internet.herokuapp.com/iframe') 

//     cy.frameLoaded("#mce_0_ifr")  // load the frame 

//     cy.iframe("#mce_0_ifr").type("Welcome");   // get frame 

//   })

  it('For Job creation',()=>{
    cy.visit('https://qa-hiring.simplifysandbox.net/jobs/create') 

    cy.frameLoaded(".ql-editor.ql-blank")  // load the frame 
    cy.iframe(".ql-editor.ql-blank").type("Welcome");  // get frame 
    cy.get(".button[aria-label='Bold'] svg").click()



  })



})
