describe('pagina de detalle vuelo', () => {
    const detalleHotel = '[data-cy="detalle-hotel"]'
    const detallePrecio = '[data-cy="detalle-precio"]'
    const detalleDisponibilidad = '[data-cy="detalle-disponibilidad"]'

    it('el detalle del vuelo se muestran correctamente', () => {
        cy.visit('#/destinos/1/hoteles/h1')

        cy.get(detalleHotel)
            .should('be.visible')
            .and('include.text', 'Hotel en Berlin, Alemania (A)')
        cy.contains(detallePrecio, 'Precio: $150.000')
        cy.contains(detalleDisponibilidad, /^Disponible$/)
    })
})