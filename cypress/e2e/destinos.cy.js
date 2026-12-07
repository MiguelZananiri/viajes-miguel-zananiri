describe('pagina de destinos', () => {
    const destinos = '[data-cy="destinos-cy"]'
    const ciudad = '[data-cy="destino-ciudad"]'
    const pais = '[data-cy="destino-pais"]'
    const actividad = '[data-cy="destino-actividad"]'
    const enlaceVuelo = '[data-cy="link-vuelos"]'
    const nombreVuelo = '[data-cy="vuelo-vuelo"]'
    const enlaceHotel = '[data-cy="link-hoteles"]'
    const nombreHotel = '[data-cy="hotel-hotel"]'


    it('los destinos se muestran correctamente', () => {
        cy.visit('/#/destinos')

        cy.get(destinos).should('have.length', 3)
        cy.contains(ciudad, /^Berlin$/).should('be.visible')
        cy.contains(pais, /^Pais: Alemania$/).should('be.visible')
        cy.contains(actividad, /^Actividad popular: Recorrer East Side Gallery$/).should('be.visible')
    })

    it('acceder a la pagina vuelos', () => {
        cy.visit('/#/destinos')

        cy.contains(enlaceVuelo, /^Vuelos$/).click()

        cy.location('hash').should('eq', '#/destinos/1/vuelos')
        cy.get(nombreVuelo)
            .should('be.visible')
            .and('include.text', 'Vuelo a Berlin, Alemania (A)')
    })

    it('acceder a la pagina hoteles', () => {
        cy.visit('/#/destinos')

        cy.contains(enlaceHotel, /^Hoteles$/).click()

        cy.location('hash').should('eq', '#/destinos/1/hoteles')
        cy.get(nombreHotel)
            .should('be.visible')
            .and('include.text', 'Hotel en Berlin, Alemania (A)')
    })
})  