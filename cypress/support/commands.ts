/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
declare global {
  namespace Cypress {
    interface Chainable {
      createBin(data: object): Chainable<any>
      readBin(binId: string): Chainable<any>
      updateBin(binId: string, newData: object): Chainable<any>
      deleteBin(binId: string): Chainable<any>
    }
  }
}

Cypress.Commands.add('createBin', (data) => {
  return cy.request({
    method: 'POST',
    url: '/v3/b',
    headers: {
      'X-Master-Key': Cypress.env('API_KEY'),
      'Content-Type': 'application/json'
    },
    body: data
  })
})

Cypress.Commands.add('readBin', (binId) => {
  return cy.request({
    method: 'GET',
    url: `/v3/b/${binId}`,
    headers: {
      'X-Master-Key': Cypress.env('API_KEY')
    }
  })
})

Cypress.Commands.add('updateBin', (binId, newData) => {
  return cy.request({
    method: 'PUT',
    url: `/v3/b/${binId}`,
    headers: {
      'X-Master-Key': Cypress.env('API_KEY'),
      'Content-Type': 'application/json'
    },
    body: newData
  })
})

Cypress.Commands.add('deleteBin', (binId) => {
  return cy.request({
    method: 'DELETE',
    url: `/v3/b/${binId}`,
    headers: {
      'X-Master-Key': Cypress.env('API_KEY')
    }
  })
})

export {}