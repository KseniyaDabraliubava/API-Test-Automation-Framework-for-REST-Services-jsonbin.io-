describe('UPDATE BIN — PUT /v3/b/:id', () => {

  let testBinId: string

  beforeEach(() => {
    cy.createBin({ status: 'Book', version: 1 }).then((response) => {
      testBinId = response.body.metadata.id
    })
  })

  it('Test 1: Update the bin with new data', () => {
    const newData = { status: 'Published', version: 2 }

    cy.updateBin(testBinId, newData).then((response) => {
      expect(response.status).to.equal(200)
      expect(response.body.record).to.deep.equal(newData)
    })
  })

  it('Test 2: After updating, reading returns new data', () => {
    const newData = { message: 'Updated' }

    cy.updateBin(testBinId, newData).then(() => {
      cy.readBin(testBinId).then((response) => {
        expect(response.body.record).to.deep.equal(newData)
      })
    })
  })

  it('Test 3: Update bin with complex data', () => {
    const newData = {
      order: { id: '12345', total: 2500 },
      items: ['toy 1', 'toy 2']
    }

    cy.updateBin(testBinId, newData).then((response) => {
      expect(response.status).to.equal(200)
      expect(response.body.record).to.deep.equal(newData)
    })
  })

  it('Test 4: Data changes with each update', () => {
    cy.updateBin(testBinId, { round: 1 }).then((first) => {
      cy.updateBin(testBinId, { round: 2 }).then((second) => {
        expect(first.body.record.round).to.equal(1)
        expect(second.body.record.round).to.equal(2)
      })
    })
  })

  it('Test 5: Update the bin with minimal data', () => {
    cy.updateBin(testBinId, { updated: true }).then((response) => {
      expect(response.status).to.equal(200)
      expect(response.body.record.updated).to.equal(true)
    })
  })

})