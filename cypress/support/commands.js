Cypress.Commands.add('criarUsuario', (userName, password) => {
  return cy.api({
    method: 'POST',
    url: 'https://demoqa.com/Account/v1/User',
    headers: {
      accept: 'application/json',
      'Content-Type': 'application/json'
    },
    body: {
      userName,
      password
    },
    failOnStatusCode: false
  })
})

Cypress.Commands.add('gerarToken', (userName, password) => {
  return cy.api({
    method: 'POST',
    url: 'https://demoqa.com/Account/v1/GenerateToken',
    headers: {
      accept: 'application/json',
      'Content-Type': 'application/json'
    },
    body: {
      userName,
      password
    },
    failOnStatusCode: false
  })
})

Cypress.Commands.add('authorized', (userName, password) => {
  return cy.api({
    method: 'POST',
    url: 'https://demoqa.com/Account/v1/Authorized',
    headers: {
      accept: 'application/json',
      'Content-Type': 'application/json'
    },
    body: {
      userName,
      password
    },
    failOnStatusCode: false
  })
})

Cypress.Commands.add('listBooks', () => {
  return cy.api({
    method: 'GET',
    url: 'https://demoqa.com/BookStore/v1/Books',
    headers: {
      accept: 'application/json'
    },
    failOnStatusCode: false
  })
})

Cypress.Commands.add('rentBooks', (userId, token, isbns) => {
  return cy.api({
    method: 'POST',
    url: 'https://demoqa.com/BookStore/v1/Books',
    headers: {
      accept: 'application/json',
      'Content-Type': 'application/json',
      authorization: `Bearer ${token}`
    },
    body: {
      userId: userId,
      collectionOfIsbns: isbns.map(isbn => ({ isbn }))
    },
    failOnStatusCode: false
  })
})

Cypress.Commands.add('chosenBooks', (userId, token) => {
  return cy.api({
    method: 'GET',
    url: `https://demoqa.com/Account/v1/User/${userId}`,
    headers: {
      accept: 'application/json',
      authorization: `Bearer ${token}`
    },
    failOnStatusCode: false
  })
})