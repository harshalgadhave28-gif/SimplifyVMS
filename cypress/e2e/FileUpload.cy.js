import ('cypress-file-upload')

describe('file uploads', () => {
  it.only('single file uploads',()=>{
    cy.visit('https://the-internet.herokuapp.com/upload')
    cy.get('#file-upload').attachFile('404 pages.rtf')
    cy.get('#file-submit').click()
    cy.get("div[class='example'] h3").should('have.text','File Uploaded')

  })

  it('single file uploads',()=>{
    cy.visit('https://davidwalsh.name/demo/multiple-file-upload.php')
    cy.get('#filesToUpload').attachFile(["404 pages.rtf","inter system testing example.txt"])
    cy.get(":nth-child(6) > strong')").should('have.text','Files You Selected:')
    
  })

  
})
