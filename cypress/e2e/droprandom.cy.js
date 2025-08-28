describe('dropdown', () => {
    before('',()=>{
        cy.visit("https://the-internet.herokuapp.com/dropdown");
    })
  it('select dropdown',()=>{
    cy.get('#dropdown').select();
    cy.get('#dropdown').then($options=>{
        const randomIndex= Math.floor(Math.random()*$options.length)
        cy.wrap($options[randomIndex]).click();
    })
    
  })
})
