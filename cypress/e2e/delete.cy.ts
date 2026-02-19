describe('DELETE BIN — DELETE /v3/b/:id', () => {

  it('Test 1: Remove bin', () => {
    cy.createBin({ forDelete: true }).then((response) => {
      const binId = response.body.metadata.id

      cy.deleteBin(binId).then((deleteResponse) => {
        expect(deleteResponse.status).to.equal(200)
      })
    })
  })

  it('Test 2: After deleting bin it cannot be read.', () => {
    cy.createBin({ willBeDeleted: true }).then((response) => {
      const binId = response.body.metadata.id

      cy.deleteBin(binId).then(() => {
        cy.request({
          method: 'GET',
          url: `/v3/b/${binId}`,
          headers: { 'X-Master-Key': Cypress.env('API_KEY') },
          failOnStatusCode: false
        }).then((readResponse) => {
          expect(readResponse.status).to.be.oneOf([400, 404])
        })
      })
    })
  })

  it('Test 3: Deletion response contains required fields', () => {
    cy.createBin({ check: true }).then((response) => {
      const binId = response.body.metadata.id

      cy.deleteBin(binId).then((deleteResponse) => {
        expect(deleteResponse.status).to.equal(200)
        expect(deleteResponse.body).to.have.property('message')
        expect(deleteResponse.body).to.have.property('metadata')
        expect(deleteResponse.body.metadata.id).to.equal(binId)
      })
    })
  })

  it('Test 4: Deleting a non-existent bean returns an error', () => {
    cy.request({
      method: 'DELETE',
      url: '/v3/b/000000000000000000000000',
      headers: { 'X-Master-Key': Cypress.env('API_KEY') },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.be.oneOf([400, 404])
      expect(response.body).to.have.property('message')
    })
  })

  it('Test 5: Full cycle', () => {
    cy.createBin({ step: 'Created' }).then((createResponse) => {
      const binId = createResponse.body.metadata.id

      cy.updateBin(binId, { step: 'Updated' }).then(() => {
        cy.readBin(binId).then((readResponse) => {
          expect(readResponse.body.record.step).to.equal('Updated')

          cy.deleteBin(binId).then(() => {
            cy.request({
              method: 'GET',
              url: `/v3/b/${binId}`,
              headers: { 'X-Master-Key': Cypress.env('API_KEY') },
              failOnStatusCode: false
            }).then((finalResponse) => {
              expect(finalResponse.status).to.be.oneOf([400, 404])
            })
          })
        })
      })
    })
  })

})