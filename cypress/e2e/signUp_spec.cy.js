//test du sign up
describe('Sign up', () => {
	// birthdate error
	it('schould sign up but birthdate error', () => {
		cy.visit('/signup');
		cy.get('input[name="birthdate"]').type('pas une date');
		cy.get('input[name="email"]').type('emailCypress@test.com');
		cy.get('input[name="password"]').type('Azerty123&');
		cy.get('input[name="confirm_password"]').type('Azerty123&');
		cy.get('button[type="submit"]').click();
		cy.url().should('include', '/signup');
	});
	it('schould sign up but birthdate error', () => {
		cy.visit('/signup');
		cy.get('input[name="birthdate"]').type(''); // empty
		cy.get('input[name="email"]').type('emailCypress@test.com');
		cy.get('input[name="password"]').type('Azerty123&');
		cy.get('input[name="confirm_password"]').type('Azerty123&');
		cy.get('button[type="submit"]').click();
		cy.url().should('include', '/signup');
	});
	// email error
	it('should sign up but email error', () => {
		cy.visit('/signup');
		cy.get('input[name="birthdate"]').type('1990-01-01');
		cy.get('input[name="email"]').type('emailCypress');
		cy.get('input[name="password"]').type('Azerty123&');
		cy.get('input[name="confirm_password"]').type('Azerty123&');
		cy.get('button[type="submit"]').click();
		cy.url().should('include', '/signup');
	});
	// password error
	it('should sign up but password error', () => {
		cy.visit('/signup');
		cy.get('input[name="birthdate"]').type('1990-01-01');
		cy.get('input[name="email"]').type('emailCypress@test.com');
		cy.get('input[name="password"]').type('Azerty123');
		cy.get('input[name="confirm_password"]').type('Azerty123');
		cy.get('button[type="submit"]').click();
		cy.url().should('include', '/signup');
	});
	// signup success
	it('should sign up', () => {
		cy.visit('/signup');
		cy.get('input[name="birthdate"]').type('1990-01-01');
		cy.get('input[name="email"]').type('emailCypress@test.com');
		cy.get('input[name="password"]').type('Azerty123&');
		cy.get('input[name="confirm_password"]').type('Azerty123&');
		cy.get('button[type="submit"]').click();
		cy.url().should('include', '/signup');
	});
});
