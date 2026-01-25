
describe('Login and Logout Test', () => {
  it('logs in and logout successfully', () => {
    // Visit/Open the website
    cy.visit('https://demo.guru99.com/V4/')
    // Login
    cy.get('input[name="uid"]').type('mngr652442')
    cy.get('input[name="password"]').type('YjEhEma')
    cy.get('input[name="btnLogin"]').click()
    cy.wait(2000)
    cy.scrollTo('bottom')
    //cy.contains('Log out').click()
  })

})
