describe('Alert',()=>{
  it.skip ('jS Alert',()=>{

    cy.visit('https://the-internet.herokuapp.com/javascript_alerts')
    cy.get("button[onclick='jsAlert()']").click();
    // for triger a event we use it window:alert
    cy.on('window:alert',(t)=>{
        expect(t).to.contain('I am a JS Alert');
    })

    // alerrt window automatically close
    cy.get('#result').should('have.text','You successfully clicked an alert')

  })

  it.skip('Conform Alert-cancel',()=>{

    cy.visit('https://the-internet.herokuapp.com/javascript_alerts')
    cy.get("button[onclick='jsConfirm()']").click()
        // for triger a event we use it window:confirm
    cy.on('window:confirm',(t)=>{
        expect(t).to.contain('I am a JS Confirm');
    })

    cy.on('window:confirm',()=>false); // it closes alert window using cancel button

    cy.get('#result').should('have.text','You clicked: Cancel')

  })


  it('Js Prompat Alert ',()=>{

    cy.visit('https://the-internet.herokuapp.com/javascript_alerts')
    cy.window().then((win)=>{
        cy.stub(win,'prompt').returns('welcome');
    }) 
    cy.get("button[onclick='jsPrompt()']").click() 

    cy.on('window:prompt',()=> false)
    cy.get('#result').should('have.text','You entered: welcome');


  })

})