describe('pagina de vuelos', () => {
    const vuelos = '[data-cy="vuelos"]'
    const nombreVuelos = '[data-cy="vuelo-vuelo"]'
    const vueloPrecio = '[data-cy="vuelo-precio"]'
    const Fecha = '[data-cy="vuelo-fecha"]'
    const disponibilidad = '[data-cy="vuelo-disponibilidad"]'
    const enlaceDetalle = '[data-cy="link-detalle"]'
    const detalleVuelo = '[data-cy="detalle-vuelo"]'

    it('los vuelos se muestran correctamente', () => {
        cy.visit('#/destinos/1/vuelos')

        cy.get(vuelos).should('have.length', 3)
        cy.contains(nombreVuelos, 'Vuelo a Berlin, Alemania (A)')
        cy.contains(vueloPrecio, 'CLP$ 420.000')
        cy.contains(Fecha, /^Fecha: 05-11-2026$/)
        cy.contains(disponibilidad, /^Disponible$/)
    })

    it('acceder a la pagina detalles vuelo', () => {
        cy.visit('#/destinos/1/vuelos')

        cy.contains(enlaceDetalle, /^Ver detalles$/).click()

        cy.location('hash').should('eq', '#/destinos/1/vuelos/v1')
        cy.get(detalleVuelo)
            .should('be.visible')
            .and('include.text', 'Vuelo a Berlin, Alemania (A)')
    })
})