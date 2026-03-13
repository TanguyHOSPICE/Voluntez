const { describe } = require('node:test');
// const { ProfileUserFaker } = require('../../src/pages/Profile/ProfileUserFaker');

describe('Profile Page', () => {
	beforeEach(() => {
		cy.visit('/profile/21'); // Choix d'un utilisateur
	});

	describe('display the user personal infos', () => {
		it('should display user info', () => {
			// cy.get('h6').contains('Nom');
			cy.get('input[label="lastname"]').should('exist'); // Vérification qu'un lastname exist
		});

		it('should handle firstname ', () => {
			cy.get('input[label="firstname"]').should('exist'); // Vérification qu'un firstname exist
		});

		it('should handle birthdate ', () => {
			cy.get('input[label="birthdate"]').should('exist'); // Vérification qu'un birthdate exist
		});

		it('should handle phone ', () => {
			cy.get('input[label="phone"]').should('exist'); // Vérification qu'un phone exist
		});

		it('should handle address ', () => {
			cy.get('input[label="address"]').should('exist'); // Vérification qu'une address exist
		});

		it('should handle city ', () => {
			cy.get('input[label="city"]').should('exist'); // Vérification qu'une city exist
		});

		it('should handle zip ', () => {
			cy.get('input[label="zip"]').should('exist'); // Vérification qu'un zip exist
		});
	});

	describe('display the user avatar infos', () => {
		it('should display user avatar', () => {
			cy.get('input[label="avatar"]').should('exist'); // Vérification qu'un avatar exist
		});
	});

	describe('display the user logIn infos', () => {
		it('should display user email', () => {
			cy.get('input[label="email"]').should('exist'); // Vérification qu'un email exist
		});
		it('should display user password', () => {
			cy.get('input[label="password"]').should('exist'); // Vérification qu'un password exist
		});
	});
});
