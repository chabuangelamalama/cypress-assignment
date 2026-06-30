

describe('Mini Project', () => {

  beforeEach(() => {
    cy.visit('https://testautomationpractice.blogspot.com/');
  });

  it('fills the complete form', () => {

    cy.get('#name').type('Angela');
    cy.get('#email').type('angela@gmail.com');
    cy.get('#phone').type('0712345678');
    cy.get('#textarea').type('I am learning Cypress.');

  
    cy.get('#female').check();

   
    cy.get('#sunday').check();
    cy.get('#monday').check();
    cy.get('#monday').uncheck();

  
    cy.get('#country').select('Canada');
    
    cy.get('#country').scrollIntoView();

    cy.get('#name').should('have.value', 'Angela');
    cy.get('#female').should('be.checked');
    cy.get('#sunday').should('be.checked');
    cy.get('#monday').should('not.be.checked');
    cy.get('#country').should('have.value', 'canada');

  });

});
