
describe('Login and Logout Test', () => {
  it('logs in and logs out successfully', () => {
    // Visit/Open the website
    cy.visit('https://demo.guru99.com/V4/')

    // Login
    cy.get('input[name="uid"]').type('mngr630968')
    cy.get('input[name="password"]').type('UbytadU')
    cy.get('button[type="btnLogin"]').click()

  })
})
