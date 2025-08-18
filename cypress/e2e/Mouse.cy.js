import 'cypress-iframe'
require ('@4tw/cypress-drag-drop')

describe('Mouse Operations', () => {
//   it.skip('Mouse Hover', () => {
//     cy.visit("https://testautomationpractice.blogspot.com/")

//         cy.get("div[id='HTML3'] a:nth-child(1)").should('not.be.visible');

//     cy.get('.dropbtn').trigger('mouseover').click();
//     cy.get("div[id='HTML3'] a:nth-child(1)").should('be.visible')

//   });

//   it.skip('Right Click', () => {
//     cy.visit("https://swisnl.github.io/jQuery-contextMenu/demo.html");
//     // Approch 1
//     cy.get('.context-menu-one.btn.btn-neutral').rightclick()
//     cy.get('.context-menu-icon-copy > span').should('be.visible');


//   });

//   it.skip('Double Click', () => {
//     cy.visit("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_ev_ondblclick3");
//     cy.frameLoaded('#iframeResult')  // load the frame 

//     cy.iframe('#iframeResult').find("button[ondblclick='myFunction()']").trigger('dblclick')
//     cy.iframe('#iframeResult').find('#field2').should('have.value','Hello World!') 


//   });


  it('Scrolling page', () => {
     cy.visit("https://www.countries-ofthe-world.com/flags-of-the-world.html")


  });




});
 