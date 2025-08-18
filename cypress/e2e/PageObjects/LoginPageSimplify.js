class Login{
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

    SubClick(subClicks){
        cy.get('.btn_skyblue.m_0.container.btn_verify.w_75').click()
    }
}

export default Login;