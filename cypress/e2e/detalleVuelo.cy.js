describe('pagina de detalle vuelo', () => {
    const detalleVuelo = '[data-cy="detalle-vuelo"]'
    const detalleFecha = '[data-cy="detalle-fecha"]'
    const detallePrecio = '[data-cy="detalle-precio"]'
    const detalleDisponibilidad = '[data-cy="detalle-disponibilidad"]'

    it('el detalle del vuelo se muestran correctamente', () => {
        cy.visit('#/destinos/1/vuelos/v1')

        cy.get(detalleVuelo)
            .should('be.visible')
            .and('include.text', 'Vuelo a Berlin, Alemania (A)')
        cy.contains(detalleFecha, /^05-11-2026$/)
        cy.contains(detallePrecio, 'Precio: $420.000')
        cy.contains(detalleDisponibilidad, /^Disponible$/)
    })
})