import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import Destinos from '../../components/pages/Destinos.jsx'
import { server } from '../setup.js'
import { base } from '../../mocks/handlers.js'
import { http, HttpResponse } from 'msw'

test('los destinos se renderizan correctamente', async () => {

    render(
        <MemoryRouter>
            <Destinos />
        </MemoryRouter>
    )

    expect(await screen.findByText('Berlin')).toBeInTheDocument()
    expect(screen.getByText('Pais: Alemania')).toBeInTheDocument()
    expect(screen.getByText('Actividad popular: Recorrer East Side Gallery')).toBeInTheDocument()

})

test('muestra un mensaje cuando no hay destinos', async () => {
    server.use(
        http.get(`${base}api/destinos`, () => {
            return HttpResponse.json([])
        })
    )

    render(
        <MemoryRouter>
            <Destinos />
        </MemoryRouter>
    )

    expect(
        await screen.findByText('No hay destinos disponibles.')
    ).toBeInTheDocument()

})

test('muestra un mensaje cuando los datos no se han cargado', async () => {
    server.use(
        http.get(`${base}api/destinos`, () => {
            return new HttpResponse(null, { status: 500 })
        })
    )

    render(
        <MemoryRouter>
            <Destinos />
        </MemoryRouter>
    )

    expect(
        await screen.findByText('Los datos no se han cargado')
    ).toBeInTheDocument()
})

test('el boton vuelos lo direcciona a la pagina vuelos', async () => {
    const user = userEvent.setup()

    render(
        <MemoryRouter initialEntries={['/destinos']}>
            <Routes>
                <Route path="/destinos" element={<Destinos />} />
                <Route path="/destinos/:destinoId/vuelos" element={<h1>VUELOS</h1>} />
            </Routes>
        </MemoryRouter>
    )

    expect(await screen.findByText('Berlin')).toBeInTheDocument()

    const enlaces = screen.getAllByRole('link', { name: 'Vuelos' })

    await user.click(enlaces[0])

    expect(screen.getByText('VUELOS')).toBeInTheDocument()
})

test('el boton hoteles lo direcciona a la pagina hoteles', async () => {
    const user = userEvent.setup()

    render(
        <MemoryRouter initialEntries={['/destinos']}>
            <Routes>
                <Route path="/destinos" element={<Destinos />} />
                <Route path="/destinos/:destinoId/hoteles" element={<h1>HOTELES</h1>} />
            </Routes>
        </MemoryRouter>
    )

    expect(await screen.findByText('Berlin')).toBeInTheDocument()

    const enlaces = screen.getAllByRole('link', { name: 'Hoteles' })

    await user.click(enlaces[0])

    expect(screen.getByText('HOTELES')).toBeInTheDocument()
})