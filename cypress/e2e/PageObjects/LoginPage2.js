class login
{
    textUsername="input[placeholder='Username']";
    txtPassword="input[placeholder='Password']";
    btnSubmit="button[type='submit']";
    lblmsg='.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module';


    setUserName(username)  // methods 
    {
        cy.get(this.textUsername).type (username);
    }

    setPassword(password)
    {
        cy.get(this.txtPassword).type (password);
    }
    ClickSubmit(){
        cy.get(this.btnSubmit).click();
    }

    VerifyLogin(){
        cy.get(this.lblmsg).should('have.text','Dashboard');

    }

}

export default login;