describe('pagina de hoteles', () => {
    const hoteles = '[data-cy="hoteles"]'
    const nombrehoteles = '[data-cy="hotel-hotel"]'
    const hotelPrecio = '[data-cy="hotel-precio"]'
    const disponibilidad = '[data-cy="hotel-disponibilidad"]'
    const enlaceDetalle = '[data-cy="link-detalle"]'
    const detalleHotel = '[data-cy="detalle-hotel"]'

    it('los hoteles se muestran correctamente', () => {
        cy.visit('#/destinos/1/hoteles')

        cy.get(hoteles).should('have.length', 3)
        cy.contains(nombrehoteles, 'Hotel en Berlin, Alemania (A)')
        cy.contains(hotelPrecio, 'CLP$ 150.000')
        cy.contains(disponibilidad, /^Disponible$/)
    })

    it('acceder a la pagina detalles hotel', () => {
        cy.visit('#/destinos/1/hoteles')

        cy.contains(enlaceDetalle, /^Ver detalles$/).click()

        cy.location('hash').should('eq', '#/destinos/1/hoteles/h1')
        cy.get(detalleHotel)
            .should('be.visible')
            .and('include.text', 'Hotel en Berlin, Alemania (A)')
    }) 
})