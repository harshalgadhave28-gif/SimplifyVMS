import Login from "../PageObjects/LoginPageSimplify"

describe('Login Page', () => {
    // hook for visite url
    beforeEach(() => {
    cy.visit('https://qa-account.simplifysandbox.net/');
    });

    it('Vlidations On UI',()=>{
    cy.get("h2[class='ml_9'] b").should('have.text',"Welcome to Simplify VMS")  // identify the text 
    cy.get(".text-secondary.fs_15.mt_10.ml_9").should('contain.text',"Login to your Simplify Account to Continue")  // validating the continuw button
    cy.get(".text-secondary.fs_13.pt_10").should('contain',"By clicking Sign In, you agree to our Privacy Policy")  // validating the text 
    cy.get("div[class='col-sm-8 text-secondary'] p").should('be.visible')   // forgot text visibel 
    cy.get("img[alt='Simplify-logo']").should('be.visible')  // logo visibel
  })
  
  it('Language biutton validation',()=>{
    cy.get('.btn.btn_light.bg_color.small.float-right.text-dark.border.fs_14.mt-1.ng-star-inserted').click()
    cy.get('.col-8.pb-1.fs_14.bg_color').should('have.text',"Language")
    cy.get('.icon-default.material-icons.cursor.fs_18').click()
  })

  it('Username validation',()=>{
    cy.get("span[class='fs_13 cursor lh-40 color_gray_113']").should('contain','Username').click()
    let user=new Login();
    user.clickUsername("Admin")
    user.SubClick()
  })


  it('Simplify Login page',()=>{
    const lnt=new Login();
    lnt.SetUsername("admin");
    lnt.SetPassword("Admin@Simplify");
    lnt.ClickSubmit();
  })

})
