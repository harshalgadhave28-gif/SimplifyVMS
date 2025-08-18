describe('record and suite', () => {
  it('teste 1', () => {
    /* ==== Generated with Cypress Studio ==== */
    cy.visit('https://www.youtube.com/');
    cy.get('.ytSearchboxComponentInput').clear('te');
    cy.get('.ytSearchboxComponentInput').type('testers talk');
    cy.get('.ytSearchboxComponentSearchButton > yt-icon > .yt-icon-shape > div').click();
    cy.get('.ytd-channel-renderer > #img').click();
    cy.get('.ytThumbnailHoverOverlayViewModelScrim').click();
    cy.get('#movie_player > .html5-video-container > .video-stream').click();
    /* ==== End Cypress Studio ==== */
    
  })
})