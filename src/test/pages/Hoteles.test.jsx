import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import Hoteles from '../../components/pages/Hoteles.jsx'
import DetalleHotel from '../../components/pages/DetalleHotel.jsx'
import userEvent from '@testing-library/user-event'

test('los hoteles se renderizan correctamente', async () => {
    render(
        <MemoryRouter initialEntries={['/destinos/1/hoteles']}>
            <Routes>
                <Route path="/destinos/:destinoId/hoteles" element={<Hoteles />} />
            </Routes>
        </MemoryRouter>
    )

    expect(await screen.findByText('Hotel en Berlin, Alemania (A)')).toBeInTheDocument()
    expect(screen.getByText('CLP$ 150.000')).toBeInTheDocument()
    expect(screen.getAllByText('Disponible').length).toBeGreaterThan(0)
})

test('muestra un mensaje cuando no hay hoteles', async () => {
    render(
        <MemoryRouter>
            <Hoteles />
        </MemoryRouter>
    )

    expect(
        await screen.findByText('No hay hoteles disponibles.')
    ).toBeInTheDocument()
})

test('el boton ver detalles lo direcciona a la pagina detalle hotel', async () => {
    const user = userEvent.setup()
    const hoteles = [
    {
        id: 'h1',
        hotel: 'Hotel en Berlin, Alemania (A)',
        precio: 150000
    }
]

    render(
        <MemoryRouter initialEntries={['/destinos/1/hoteles']}>
            <Routes>
                <Route path="/destinos/:destinoId/hoteles" element={<Hoteles />} />
                <Route path="/destinos/:destinoId/hoteles/:id" element={<DetalleHotel hoteles={hoteles}/>} />
            </Routes>
        </MemoryRouter>
    )

    expect(await screen.findByText('Hotel en Berlin, Alemania (A)')).toBeInTheDocument()

    const enlaces = screen.getAllByRole('link', { name: 'Ver detalles' })

    await user.click(enlaces[0])

    expect(screen.getByText('DETALLE HOTEL')).toBeInTheDocument()
})