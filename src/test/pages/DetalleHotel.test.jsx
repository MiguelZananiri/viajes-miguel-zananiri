import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import DetalleHotel from '../../components/pages/DetalleHotel.jsx'

test('el detalle del hotel se renderiza correctamente', () => {
    const hoteles = [
        {
            "id": "h1",
            "destinoId": 1,
            "imagen": "/images/hotel1.jpg",
            "hotel": "Hotel en Berlin, Alemania (A)",
            "precio": 150000,
            "disponible": true
        }
    ]

    render(
        <MemoryRouter initialEntries={['/hoteles/h1']}>
            <Routes>
                <Route
                    path="/hoteles/:id"
                    element={<DetalleHotel hoteles={hoteles} />}
                />
            </Routes>
        </MemoryRouter>
    )

    expect(screen.getByText('Hotel en Berlin, Alemania (A)')).toBeInTheDocument()
    expect(screen.getByText('Precio: $150.000'))
    expect(screen.getByText('Disponible')).toBeInTheDocument()
})

test('muestra un mensaje cuando no se encuentra el hotel', () => {

    render(
        <MemoryRouter initialEntries={['/hoteles/h99']}>
            <Routes>
                <Route
                    path="/hoteles/:id"
                    element={<DetalleHotel hoteles={[]} />}
                />
            </Routes>
        </MemoryRouter>
    )

    expect(screen.getByText('No se encontro el hotel')).toBeInTheDocument()
})