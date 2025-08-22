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
    cy.get(".login-field-icon.material-icons.search_img.mt_12.fs_19").should('be.visible')  // massage logo 
    cy.get(".valid-field-i-green.material-icons.right_img.mt_12.fs_17").should('be.visible')  // right logo
    cy.get(".login-field-icon.material-icons.password_img.mt_12.fs_19").should('be.visible') // key logo 
    cy.get(".material-icons.visibility-icon.right_img.mt_12.fs_17").should('be.visible').click() // eye icon vaidate 

  })
  
  // language button validation 
  it('Language biutton validation',()=>{
    cy.get('.btn.btn_light.bg_color.small.float-right.text-dark.border.fs_14.mt-1.ng-star-inserted').click()
    cy.get('.col-8.pb-1.fs_14.bg_color').should('have.text',"Language")
    cy.get('.icon-default.material-icons.cursor.fs_18').click()
  })

  // login page username validation
  it('Username validation',()=>{
    cy.get("span[class='fs_13 cursor lh-40 color_gray_113']").should('contain','Username').click()
    cy.get(".text-secondary.fs_15").should('have.text',' Enter your registered email to receive your username If you dont have an email address in the system, contact a system administrator for assistance ') //varify the text 
    let user=new Login();
    user.clickUsername("Admin")
    user.SubClick()
  })

  // password validation 
  it('pasword validatioin',()=>{
    cy.get("span[class='fs_13 color_gray_113 cursor lh-40']").should('contain','Password?').click()
    cy.get("h2[class='pb-2'] b").should('contain','Forgot your Password?')
    let pas= new Login();
    pas.ClickPassn("Admin@Simplify")
    pas.ClickSubm();

    // click on try loging in 
    cy.get("span[class='color_gray_113 cursor'] u").should('have.text','Try logging in').click()
  })

  // login with invalid passwords 
  it('Simplify login page with invalid data',()=>{
    let int2 =new Login();
    int2.SetUsername("admin2");
    int2.SetPassword("admin@simplify");
    int2.ClickSubmit();
  })


  // login page with valid data 
  it('Simplify Login page',()=>{
    const lnt=new Login();
    lnt.SetUsername("admin");
    lnt.SetPassword("Admin@Simplify"); 
    lnt.ClickSubmit();
  })


  // invalid data

})

export default Login