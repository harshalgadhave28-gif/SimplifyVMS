import Login from "../PageObjects/LoginPageSimplify";
Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})

describe('Fee configuration', () => {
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


it('confi the fee',()=>{
    cy.get(':nth-child(7) > .d-flex > .px-2').click() // configuration
    cy.get(':nth-child(5) > .sub-item > .mt-2 > .nested-menu-item > .d-flex > .p-element').click();  // fee config 
    cy.get('.c-btn-primary-medium-left-icon').click()   // create new
    const FeeConfig= [   /// fee config names 
        "Admission Fee","Registration Fee","Examination Fee","Library Fee","Sports Fee","Tuition Fee"
    ]
    const feeconfigname = Math.floor(Math.random()*FeeConfig.length);
    const FeeName = FeeConfig[feeconfigname];
    cy.get("input[placeholder='Fee Configuration name']").click().type(FeeName)
    cy.get("label[for='is_all_hierarchy']").click()
    // cy.get("ng-select[class='mt-2 help_icon_color ng-select-multiple ng-select-searchable ng-select-clearable ng-select ng-touched ng-dirty ng-select-bottom ng-invalid'] span[class='ng-arrow-wrapper']").click()
    // cy.get("#a9379332503d-0").click()
    cy.get("label[for='toggleSwitch9']").click();  

    cy.get(':nth-child(5) > .col-md-12 > div[_ngcontent-ng-c3053467688=""] > .mt-2 > .ng-select-container').then($options=>{     // vendor selection
        const vendorselection = Math.floor(Math.random()* $options.length)
        cy.wrap($options[vendorselection]).click();
    })

    cy.get("#icondisplay").then($dates=>{
        cy.SelectRandomDate($dates)
    })
    // funding module 
    cy.get("ng-select[placeholder='Select Funding Model'] div[class='ng-select-container']").click();
        cy.get("div[role='listbox']").then($options=>{
            const Funding= $options.length;
            const Fundingmodule= Math.floor(Math.random()* Funding);
            cy.wrap($options.eq(Fundingmodule)).click()

        })

        // sorsing module
         cy.get(':nth-child(3) > .col-md-12 > div[_ngcontent-ng-c3053467688=""] > .mt-2 > .ng-select-container').click();
         cy.get("div[role='listbox']").then($options=>{
            const source= $options.length;
            const sourcemodule = Math.floor(Math.random()* source);
            cy.wrap($options [sourcemodule]).click(); 
         })

        //  fee type
        //  cy.get('.pt_32 > .ng-select-searchable > .ng-select-container').click();
        //  cy.get('div[class="ng-dropdown-panel-items scroll-host"]').then($options=>{
        //     const feez= $options.length;
        //     const feezneed= Math.floor(Math.random()* feez)
        //     cy.wrap($options [feezneed]).click()
        //  })
        // fee type 
        cy.selectRandomOption(
            '.pt_32 > .ng-select-searchable > .ng-select-container > .ng-value-container > .ng-input > input'
        )

        // fee applicabel module 
        cy.selectRandomOption(
            ':nth-child(7) > .sub-scroll-container > .mb_12 > .col-md-4 > .ng-select-searchable > .ng-select-container'
        )

        // fee applicabel module
        cy.selectRandomOption(
            "div[class='col-md-4 pt_4 select_style'] div[class='ng-select-container']"
        )

        // assignmnet fee
        const randompersentage= (Math.random()* 100).toFixed(2);
        cy.get('input[role="spinbutton"]')
        .type(randompersentage)

        const randompersentages =(Math.random()* 100).toFixed(2);
        cy.get("input[data-pc-section='input']")
        .type(randompersentages)
      
})
})