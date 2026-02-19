describe('READ BIN — GET /v3/b/:id', () => {

  let testBinId: string

  const testData = {
    product: 'Toy for cat',
    price: 100500,
    inStock: true
  }

  beforeEach(() => {
    cy.createBin(testData).then((response) => {
      testBinId = response.body.metadata.id
    })
  })

  it('Test 1: Read bin by ID', () => {
    cy.readBin(testBinId).then((response) => {
      expect(response.status).to.equal(200)
      expect(response.body).to.have.property('record')
    })
  })

  it('Test 2: Data bin matches the original data.', () => {
    cy.readBin(testBinId).then((response) => {
      expect(response.status).to.equal(200)
      expect(response.body.record).to.deep.equal(testData)
    })
  })

  it('Test 3: Answer contains correct structure', () => {
    cy.readBin(testBinId).then((response) => {
      expect(response.status).to.equal(200)
      expect(response.body).to.have.property('record')
      expect(response.body).to.have.property('metadata')
      expect(response.body.metadata.id).to.equal(testBinId)
    })
  })

  it('Test 4: Reading again returns the same data', () => {
    cy.readBin(testBinId).then((first) => {
      cy.readBin(testBinId).then((second) => {
        expect(second.body.record).to.deep.equal(first.body.record)
      })
    })
  })

  it('Test 5: Reading a non-existent bean returns an error', () => {
    cy.request({
      method: 'GET',
      url: '/v3/b/000000000000000000000000',
      headers: { 'X-Master-Key': Cypress.env('API_KEY') },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.be.oneOf([400, 404])
      expect(response.body).to.have.property('message')
    })
  })

})