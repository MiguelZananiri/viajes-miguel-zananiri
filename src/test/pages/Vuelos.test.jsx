import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import Vuelos from '../../components/pages/Vuelos.jsx'
import DetalleVuelo from '../../components/pages/DetalleVuelo.jsx'
import userEvent from '@testing-library/user-event'

test('los vuelos se renderizan correctamente', async () => {
    render(
        <MemoryRouter initialEntries={['/destinos/1/vuelos']}>
            <Routes>
                <Route path="/destinos/:destinoId/vuelos" element={<Vuelos />} />
            </Routes>
        </MemoryRouter>
    )

    expect(await screen.findByText('Vuelo a Berlin, Alemania (A)')).toBeInTheDocument()
    expect(screen.getByText('CLP$ 420.000')).toBeInTheDocument()
    expect(screen.getByText('Fecha: 05-11-2026')).toBeInTheDocument()
    expect(screen.getAllByText('Disponible').length).toBeGreaterThan(0)
})

test('muestra un mensaje cuando no hay vuelos', async () => {
    render(
        <MemoryRouter>
            <Vuelos />
        </MemoryRouter>
    )

    expect(
        await screen.findByText('No hay vuelos disponibles.')
    ).toBeInTheDocument()
})

test('el boton ver detalles lo direcciona a la pagina detalle vuelo', async () => {
    const user = userEvent.setup()
    const vuelos = [
        {
            id: 'v1',
            vuelo: 'Vuelo a Berlin, Alemania (A)',
            fecha: '05-11-2026',
            precio: 420000,
            disponible: true
        }
    ]

    render(
        <MemoryRouter initialEntries={['/destinos/1/vuelos']}>
            <Routes>
                <Route path="/destinos/:destinoId/vuelos" element={<Vuelos />} />
                <Route
                    path="/destinos/:destinoId/vuelos/:id"
                    element={<DetalleVuelo vuelos={vuelos} />}
                />
            </Routes>
        </MemoryRouter>
    )

    expect(await screen.findByText('Vuelo a Berlin, Alemania (A)')).toBeInTheDocument()

    const enlaces = screen.getAllByRole('link', { name: 'Ver detalles' })

    await user.click(enlaces[0])

    expect(screen.getByText('DETALLE VUELO')).toBeInTheDocument()
})