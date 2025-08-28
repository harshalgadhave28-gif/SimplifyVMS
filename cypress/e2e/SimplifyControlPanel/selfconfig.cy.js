import { faker } from "@faker-js/faker";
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


  it ('Hierarchies',()=>{
    // search bar 
    // cy.get("input[placeholder='Search..']").type('Hansen, Schmitt and Hickle').wait(3000);
    // cy.get('td.c-td.ng-star-inserted > p.truncate-text.blue-text.cursor-pointer').click();
    // cy.get("button[class='btn btn_light border_0 table_color2 fs_13 font_w_med ng-star-inserted']").click();
    // cy.get("label[for='toggleSwitchInvoice']").click();
    // cy.get('.btn.btn_success').click()
    // cy.get('body app-root button:nth-child(2)').click(); 
    cy.get('body > app-root:nth-child(1) > router-outlet:nth-child(2) > app-self-configuration:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > app-self-config-sidebar:nth-child(1) > nav:nth-child(1) > div:nth-child(2) > ul:nth-child(1) > div:nth-child(3) > li:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > span:nth-child(2)').click()
    cy.get('.c-btn.c-btn-primary-medium-left-icon.mr_8.ng-star-inserted').click()

    // cy.get("ng-select[formcontrolname='parent_hierarchy_id'] div[class='ng-select-container ng-has-value']").then(($select)=>{
    //     const mainhire= $select.find('#adda7d3ef402-1').first().val()
    //     cy.wrap($select).select(firstOption)
    //     cy.wrap($select).should('have.text',firstOption)
    //       }) 
        
    // })

    // hirearchy name 
    const hirename= faker.finance.accountName();
    cy.get("input[placeholder='Enter Name']").type(hirename)

    // hirarchy code 
    const hirecode  = Math.floor(1000+Math.random()*9000).toString();
    cy.get("input[placeholder='Maximum 5 Characters Are Only Allowed']").type(hirecode).wait(3000);
    
    /// save
    cy.get('.btn.btn_success.bg_success.m_0').click();

  })

  it('Master Data',()=>{
    cy.get('body > app-root:nth-child(1) > router-outlet:nth-child(2) > app-self-configuration:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > app-self-config-sidebar:nth-child(1) > nav:nth-child(1) > div:nth-child(2) > ul:nth-child(1) > div:nth-child(4) > li:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > span:nth-child(2)').click();
    cy.get('.c-btn.c-btn-primary-medium-left-icon.mr_8.d-flex.align-items-center.ng-star-inserted').should('contain',' Create New').click()
    const mdtname= faker.company.name();
    cy.get("input[placeholder='Enter Name']").type(mdtname)
    cy.get("label[for='toggleSwitch9']").click();
    cy.get('.d-flex.align-items-center.justify-content-between.px_12.h_40.cursor').click();
    cy.get("div[role='checkbox']").click();
    cy.get('.btn.btn_success.bg_success.m-0.ng-star-inserted').click()

})

it('Workflow',()=>{
    // cy.get("div[class='mt-2 menu_hover hover_blue subactive'] span[class='p-element cursor-pointer fs_13 font_w_nor text-ellipsis']").click();
    cy.get(':nth-child(5) > .sub-item > .mt-2 > .nested-menu-item > .d-flex > .p-element').click();
    cy.get('.c-btn.c-btn-primary-medium-left-icon.mr_8.d-flex.align-items-center.ng-star-inserted').click();

    // workflow title 
    const WorkflowNames =[
        "workflow for job",
        "workflow for hiring",
        "workflow for client",
        "workflow for vendor",
        "workflow for employee"
    ]
    const ranIndex = Math.floor(Math.random()* WorkflowNames.length);
    const Worknames= WorkflowNames[ranIndex];
    cy.get("input[placeholder='Enter Text']")
    .click().type(Worknames); 


    // module random selection
    cy.get("ng-select[placeholder='Select Module'] div[class='ng-select-container']").click();
    cy.get("div[role='listbox']").then($options=>{
        const checkval = Math.floor(Math.random()*$options.length) 
        cy.wrap($options[checkval]).click()
  })
        // event 
        cy.get("ng-select[placeholder='Select Event'] div[class='ng-select-container']").click()
        cy.get("div[role='listbox']").then($options=>{
            const eventss = Math.floor(Math.random()* $options.length)
            cy.wrap($options[eventss]).click();
  })

            // method 
            cy.get("div[class='ng-select-container']").click();
            cy.get("div[role='listbox']").then($options=>{
                const method= Math.floor(Math.random()*$options.length)
                cy.wrap($options.eq(method)).click();
            })
})

it.only('Holiday Calender',()=>{
   cy.get(':nth-child(6) > .sub-item > .mt-2 > .nested-menu-item > .d-flex > .p-element').click();
   cy.get('.c-btn.c-btn-primary-medium-left-icon.mr_8.d-flex.align-items-center.ng-star-inserted').click();
   
   // obj
   const CalName= new Login();
   const cal= CalName.CalenderName();
   cy.get('#name').clear().type(cal); 

  //  Year selection
   cy.get('.ng-select-container').click();  
   cy.get("div[role='option']").then($options => {   
  const totalOptions = $options.length
  const ranselectYear = Math.floor(Math.random() * totalOptions)
  cy.wrap($options.eq(ranselectYear)).click()  
})


cy.get("label[for='toggleSwitch2']").click();
cy.get("button[title='+ Add New']").click();
cy.get("#calendarDate").click()
// cy.get('.p-datepicker-group').then($date=>{
//   const totaldate= $date.length
//   const selectdate= Math.floor(Math.random()*totaldate)
//   cy.wrap($date.eq(selectdate)).click()
// })
cy.get('.p-datepicker-group').then($dates=>{
  cy.SelectRandomDate($dates);
})


// holiday title          
// cy.get(':nth-child(2) > #name').click()
const titleHoli = new Login();
const titles= titleHoli.HoliTitle();
cy.get(':nth-child(2) > #name').clear().type(titles)
cy.get('.btn.btn-primary.px-3').click();
cy.get('.btn.btn_success.bg_success.m_0.ng-star-inserted').click();
})


  })


  