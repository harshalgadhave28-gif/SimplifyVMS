describe('https request', () => {
  it ('get call',()=>{

    cy.request('GET','https://v4-qa.simplifysandbox.net/config/v1/api/get-all/pickList?slug=job_type&defined_by=PREDEFINED&program_id=8b09257f-832a-4229-8f50-828f2c316671')
    its('status')
    .should('equal',200);
  })
})
