import Login from "../PageObjects/LoginPageSimplify";


describe('self configuration', () => {
  beforeEach(() => {
    // cy.visit('https://qa-account.simplifysandbox.net/');
    // const lnt=new Login();
    // lnt.SetUsername("admin");
    // lnt.SetPassword("Admin@Simplify"); 
    // lnt.ClickSubmit(); 
    cy.login("admin","Admin@Simplify");

    cy.get("input[placeholder='Search..']").type('Hansen, Schmitt and Hickle');
    cy.contains("p.truncate-text.blue-text.cursor-pointer.d-inline-block.text-nowrap.ng-star-inserted[placement*='top']" , "Hansen, Schmitt and Hickle").click()
    cy.get('body app-root button:nth-child(2)').click();
    });


it('pro config',()=>{
    cy.get(':nth-child(7) > .d-flex > .px-2').click()
    cy.get(':nth-child(3) > .sub-item > .mt-2 > .nested-menu-item > .d-flex').click();
    cy.get('.btn.btn_light.hover_blue.table_color2.border-0.font_w_nor.h_40.fs_13.mr_0.ng-star-inserted').click();


})
})