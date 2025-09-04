describe('Criar usuário na DemoQA', () => {
  const userName = `Rafael_${Date.now()}`
  const password = 'Ra123456@'
  let userID
  let token
  let isbn1
  let isbn2
  let title1
  let title2

  it('Criar um usuário', () => {
    cy.criarUsuario(userName, password).then((response) => {
      expect(response.status).to.eq(201)
      userID = response.body.userID
      cy.log(`UserID: ${userID}`)
      cy.log(`Username: ${userName}`)
    })
  })

  it('Gerar um token de acesso', () => {
    cy.gerarToken(userName, password).then((response) => {
      expect(response.status).to.eq(200)
      token = response.body.token
      expect(token).to.not.be.empty
    })
  })

  it('Confirmar se o usuário criado está autorizado', () => {
    cy.authorized(userName, password).then((response) => {
      expect(response.status).to.eq(200)
    })
  })

  it('Listar os livros disponíveis', () => {
    cy.listBooks().then((response) => {
      expect(response.status).to.eq(200)

      response.body.books.forEach((book) => {
        cy.log(`ISBN: ${book.isbn} | Title: ${book.title}`)
      })

      // pegar os dois primeiros livros
      isbn1 = response.body.books[0].isbn
      title1 = response.body.books[0].title

      isbn2 = response.body.books[1].isbn
      title2 = response.body.books[1].title

      cy.log(`Primeiro Livro - ISBN: ${isbn1} | Title: ${title1}`)
      cy.log(`Segundo Livro - ISBN: ${isbn2} | Title: ${title2}`)
    })
  })

  it('Alugar dois livros de livre escolha', () => {
    cy.rentBooks(userID, token, [isbn1, isbn2]).then((response) => {
      expect(response.status).to.eq(201)

      const rentedIsbns = response.body.books.map(b => b.isbn)
      expect(rentedIsbns).to.include(isbn1)
      expect(rentedIsbns).to.include(isbn2)

      cy.log(`Livros alugados: ${rentedIsbns.join(', ')}`)
    })
  })

  it('Listar os detalhes do usuário com os livros escolhidos', () => {
  cy.chosenBooks(userID, token).then((response) => {
    expect(response.status).to.eq(200)
    expect(response.body.userId).to.eq(userID)
    expect(response.body.username).to.eq(userName)

    // valida ISBNs e Titles
    const rentedBooks = response.body.books.map(book => ({
      isbn: book.isbn,
      title: book.title
    }))

    cy.log('Livros encontrados no usuário:')
    rentedBooks.forEach(book => {
      cy.log(`ISBN: ${book.isbn} | Title: ${book.title}`)
    })

    // valida que os dois primeiros livros escolhidos aparecem na lista
    expect(rentedBooks.map(b => b.isbn)).to.include(isbn1)
    expect(rentedBooks.map(b => b.isbn)).to.include(isbn2)

    expect(rentedBooks.map(b => b.title)).to.include(title1)
    expect(rentedBooks.map(b => b.title)).to.include(title2)
  })
})




})
