import LoginPage from '../../fixtures/LoginPage.json'
class Login{

    // loginusername="input[placeholder='Enter Your Email Address Or Username']";
    // loginpassword="input[placeholder='Enter Your Password']";


    SetUsername(username){
        cy.get("input[placeholder='Enter Your Email Address Or Username']").type(username)

    }

    SetPassword(password){
        cy.get("input[placeholder='Enter Your Password']").type(password)
    }

    ClickSubmit(){
        cy.get(".btn_skyblue.w-100.align-items-center").click()

    }

    // for username we use this pom

    clickUsername(usernameF){
        cy.get("input[placeholder='Enter Your Email Address Or Username']").type(usernameF)
    }

    SubClick(){
        cy.get('.btn_skyblue.m_0.container.btn_verify.w_75').click()
    }

    // password 
    ClickPassn(passn){
        cy.get("input[placeholder='Enter Your Email Address Or Username']").type(passn)
    }

    ClickSubm(){
        cy.get(".btn_skyblue.btn_verify.m_0.w-100").click()
    }
    
}

export default Login;