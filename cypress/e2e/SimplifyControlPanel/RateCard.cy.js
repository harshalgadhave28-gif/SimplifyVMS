import Login from "../PageObjects/LoginPageSimplify";

describe('Rate Card Validation', () => {

    beforeEach(()=>{
        cy.login("admin","Admin@Simplify")
        cy.get("input[placeholder='Search..']").type('Hansen, Schmitt and Hickle');
        cy.contains("p.truncate-text.blue-text.cursor-pointer.d-inline-block.text-nowrap.ng-star-inserted[placement*='top']" , "Hansen, Schmitt and Hickle").click()
        cy.get('body app-root button:nth-child(2)').click();
    })

    it('creating.........',()=>{
        cy.get(':nth-child(9) > .d-flex > .px-2').click();
        cy.get(':nth-child(7) > .sub-item > .mt-2 > .nested-menu-item > .d-flex');
        cy.get(':nth-child(7) > .sub-item > .mt-2 > .nested-menu-item > .d-flex').click()
        // Click on action menu
        cy.get(':nth-child(1) > :nth-child(1) > a.ng-star-inserted > .text-visibility > .p-element').click();
        cy.get('.col-4 > .btn').click();
        cy.get('.btn-primary').click();
        cy.selectRandomOption(          // hirearchys 
            ':nth-child(1) > :nth-child(2) > .shadow-none > .ng-select-container'
        )
        cy.selectRandomOption(        // job template 
            '.mt-1 > .ng-select-container'
        )
        cy.selectRandomOption(   // rate card 
            ':nth-child(2) > :nth-child(2) > .shadow-none > .ng-select-container'
        )
        cy.selectRandomOption(  
            ':nth-child(3) > :nth-child(1) > .h_40 > .ng-select-container'
        )
        cy.selectRandomOption(
            '.currency_opetion > .ng-select-container'
        )
        const ratesn= Math.floor(Math.random()*100).toFixed(2) // rates in decimals
        cy.get('.col-6.input_border > .border_left_0 > .p-inputgroup > .p-inputwrapper > .p-inputnumber > .p-inputtext').click() .clear({ force: true }).type(ratesn.toString());
        
        cy.selectRandomOption(
            '.col-6.input_border > .border_left_0 > .p-inputgroup > .w_100 > .ng-select-container'
        )
        const ratesnnn= Math.floor(Math.random()*1000).toFixed(2);
        cy.get('.col-6.ng-untouched > .border_left_0 > .p-inputgroup > .p-inputwrapper > .p-inputnumber > .p-inputtext').click() .clear({ force: true }).type(ratesnnn.toString());
        
        cy.selectRandomOption(
            '[formgroupname="max_rate"] > .border_left_0 > .p-inputgroup > .w_100 > .ng-select-container > .ng-value-container > .ng-input > input'
        )
        cy.get('.btn_success').click();
        cy.get('.c-btn-success-medium').click();
    }) 
    
  
})
