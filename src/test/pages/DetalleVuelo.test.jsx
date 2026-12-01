import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import DetalleVuelo from '../../components/pages/DetalleVuelo.jsx'

test('el detalle del vuelo se renderiza correctamente', () => {
    const vuelos = [
        {
            id: 'v1',
            destinoId: 1,
            imagen: '/images/avion1.jpg',
            vuelo: 'Vuelo a Berlin, Alemania (A)',
            precio: 420000,
            fecha: '05-11-2026',
            disponible: true
        }
    ]

    render(
        <MemoryRouter initialEntries={['/vuelos/v1']}>
            <Routes>
                <Route
                    path="/vuelos/:id"
                    element={<DetalleVuelo vuelos={vuelos} />}
                />
            </Routes>
        </MemoryRouter>
    )

    expect(screen.getByText('Vuelo a Berlin, Alemania (A)')).toBeInTheDocument()
    expect(screen.getByText('Precio: $420.000'))
    expect(screen.getByText('05-11-2026')).toBeInTheDocument()
    expect(screen.getByText('Disponible')).toBeInTheDocument()
})

test('muestra un mensaje cuando no se encuentra el vuelo', () => {

    render(
        <MemoryRouter initialEntries={['/vuelos/v99']}>
            <Routes>
                <Route
                    path="/vuelos/:id"
                    element={<DetalleVuelo vuelos={[]} />}
                />
            </Routes>
        </MemoryRouter>
    )

    expect(screen.getByText('No se encontro el vuelo')).toBeInTheDocument()
})