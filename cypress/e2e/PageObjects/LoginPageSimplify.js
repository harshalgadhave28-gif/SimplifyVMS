import LoginPage from '../../fixtures/LoginPage.json'
class Login{

    // loginusername="input[placeholder='Enter Your Email Address Or Username']";
    // loginpassword="input[placeholder='Enter Your Password']";

    // methods 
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

    CalenderName() {
    const words=["Team", "projrct", "holiday", "event", "work", "schedule", "shift", "planer"];
    const randomwords = words[Math.floor(Math.random() * words.length)];
    return `${randomwords} Calendar`;    
    }

    HoliTitle(){
        const title=["Diwali","occational","Specail","Trip","Paid"];
        const randomt= title[Math.floor(Math.random ()* title.length)]
        return `${randomt} Holiday`;
    }

    FirstName(){
        let fist=["sam","camran","nick","champ","stany","rinu","nick","pream"];
        const FirstNamesss= fist[Math.floor(Math.random()* fist.length)]
        return `${FirstNamesss}`;
    }

    LastName(){
        let last=["champ","green","mat","hanrry","ronaldo","patil","patil2","future"];
        const lasts= last[Math.floor(Math.random ()* last.length)]
        return `${lasts}`
    }

    RateNames(){
        let rat=["standard rate"," Rate for overtime","Rate for others","Rate for Weekend"]
        const rats= rat[Math.floor(Math.random ()*rat.length)];
        return `${rats}`
    }
    RateConfig(){
        let con= ["Rate Config for overtime","Rate config for jobs", "Rate config for weekends"]
        const configrs= con [Math.floor(Math.random ()*con.length)];
        return `${configrs}`
    }
    qualification(){
        let qualific =["Bca","Mca","12th","Intern","enginnering","teacher","doctor"];
        let quali= qualific[Math.floor(Math.random()*qualific.length)];
        return `${quali} qualifications`
    }
    JobTitle(){
        let jobtitles=["developers","Java Dev","QA","BA","Teacher","It Empoly"];
       const skills = ["Java","Support","System","UI","UX","Fullstack","Operations"];
        let jobsn= jobtitles[Math.floor(Math.random()*jobtitles.length)];
        let skillsn= skills[Math.floor(Math.random()*skills.length)];
        return`${jobsn} ${skillsn} jobtitles`
    }
    SowTemplate(){
        let sowtemp=["Fix total Area","all Area","My Area","Sow Temp","Default Temp"];
        let sotemp=["Plan","Work","Flow","Data","Tech","Ops","Base","Core","Task"]
        let spwt=sowtemp[Math.floor(Math.random()*sowtemp.length)];
        let spwtt=sotemp[Math.floor(Math.random()*sotemp.length)];
        return`${spwt} ${spwtt} Template`
    }

}

export default Login;

