
describe('Handel Tabels', () => {
  beforeEach('Login',()=>{
    cy.visit("https://demo3x.opencartreports.com/admin/")
    cy.get("#input-username").type("demo");
    cy.get("#input-password").type("demo");
    cy.get("button[type='submit']").click();
    // customrs -> customrs 
    cy.get("#menu-customer>a").click();  // customrs main manue 

    cy.get("#menu-customer>ul>li:first-child").click()  // customr sub child
 
  })
  
  it.skip ('number of rows and column',()=>{
    cy.get('table[class="table table-bordered table-hover"]>tbody>tr').should('have.length','9');
    cy.get('table[class="table table-bordered table-hover"]>thead>tr>td').should('have.length','10');
  })

  it.skip('check cell data from specific row and column',()=>{
    cy.get('table[class="table table-bordered table-hover"]>tbody>tr:nth-child(5)>td:nth-child(3)')
    .contains("DennisAHunt@teleworm.com");

  })

  it.only('read all the row and column data in the first page',()=>{
    cy.get('table[class="table table-bordered table-hover"]>tbody>tr')
    // each and every row 
    .each( ($row, index, $rows)=>{
          
        cy.wrap($row).within(()=>{
            cy.get("td").each(($col , index, $cols )=>{
                cy.log($col.text());

            })

        })


    })

    

  })

})
