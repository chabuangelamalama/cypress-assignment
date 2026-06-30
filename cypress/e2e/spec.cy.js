describe('TodoMVC Tests', () => {

  beforeEach(() => {
    cy.visit('https://todomvc.com/examples/react/dist/')
  })

  it('should add a new todo', () => {
    cy.get('.new-todo').type('Learn Cypress{enter}')
    cy.contains('Learn Cypress').should('be.visible')
  })

  it('should mark a todo as completed', () => {
    cy.get('.new-todo').type('Complete homework{enter}')
    cy.get('.toggle').click()
    cy.get('.todo-list li').should('have.class', 'completed')
  })

  it('should delete a todo', () => {
    cy.get('.new-todo').type('Delete this task{enter}')
    cy.contains('Delete this task')
      .parents('li')
      .invoke('show')
      .find('.destroy')
      .click({ force: true })

    cy.contains('Delete this task').should('not.exist')
  })

})



