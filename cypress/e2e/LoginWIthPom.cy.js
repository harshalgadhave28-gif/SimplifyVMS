import login from "./PageObjects/LoginPage2";

describe('POM', () => {
  it('Login Test',()=>{
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    cy.get("input[placeholder='Username']").type("Admin")
    cy.get("input[placeholder='Password']").type("admin123")
    cy.get("button[type='submit']").click()
    cy.get('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module').should('have.text','Dashboard');

  })

//   by using pom

  it('Login Test',()=>{
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    const ln=new login();
    ln .setUserName("Admin");
    ln.setPassword("admin123");
    ln.ClickSubmit();
    ln.VerifyLogin();


  })

  // using porm with fixture 

  it.only('Login Test',()=>{
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    cy.fixture('orangehrm').then((data)=>{
    const ln=new login();
    ln .setUserName(data.username);
    ln.setPassword(data.password); 
    ln.ClickSubmit();
    ln.VerifyLogin();

    })

  })
})
