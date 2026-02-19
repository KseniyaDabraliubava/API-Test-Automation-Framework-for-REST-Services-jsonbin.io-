describe('CREATE BIN — POST /v3/b', () => {

  it('Test 1: Create bin with simple data', () => {
    const data = { name: 'Spok', age: 5, Animal: 'Cat' }

    cy.createBin(data).then((response) => {
      expect(response.status).to.equal(200)
      expect(response.body.record).to.deep.equal(data)
      expect(response.body.metadata.id).to.not.be.empty
    })
  })

  it('Test 2: Create bin with name', () => {
    cy.request({
      method: 'POST',
      url: '/v3/b',
      headers: {
        'X-Master-Key': Cypress.env('API_KEY'),
        'Content-Type': 'application/json',
        'X-Bin-Name': 'MyTestBin'
      },
      body: { message: 'I love cats' }
    }).then((response) => {
      expect(response.status).to.equal(200)
      expect(response.body.metadata.name).to.equal('MyTestBin')
    })
  })

  it('Test 3: Create private bin', () => {
    cy.request({
      method: 'POST',
      url: '/v3/b',
      headers: {
        'X-Master-Key': Cypress.env('API_KEY'),
        'Content-Type': 'application/json',
        'X-Bin-Private': 'true'
      },
      body: { animal: 'cat' }
    }).then((response) => {
      expect(response.status).to.equal(200)
      expect(response.body.metadata.private).to.equal(true)
    })
  })

  it('Test 4: Create a bin strong data', () => {
    const data = {
      user: { name: 'Spok', age: 5 },
      tags: ['test', 'cypress'],
      active: true
    }

    cy.createBin(data).then((response) => {
      expect(response.status).to.equal(200)
      expect(response.body.record).to.deep.equal(data)
    })
  })

  it('Test 5: Response contains all the required fields.', () => {
    cy.createBin({ test: true }).then((response) => {
      expect(response.status).to.equal(200)
      expect(response.body).to.have.property('record')
      expect(response.body).to.have.property('metadata')
      expect(response.body.metadata).to.have.property('id')
      expect(response.body.metadata).to.have.property('createdAt')
    })
  })

})