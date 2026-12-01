import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import Inicio from '../../components/pages/Inicio.jsx'
import Destinos from '../../components/pages/Destinos.jsx'
import userEvent from '@testing-library/user-event'

test('la pagina de inicio se renderiza correctamente', async () => {
    render(
        <MemoryRouter >
            <Inicio />
        </MemoryRouter>
    )

    expect(await screen.findByText('Bienvenido a TILL Airlines')).toBeInTheDocument()
    expect(screen.getByText('Pagina de vuelos y hoteles para hacer turismo')).toBeInTheDocument()

})

test('el boton explorar destinos lo direcciona a la pagina destinos', async () => {
    const user = userEvent.setup()

    render(
        <MemoryRouter >
            <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/destinos" element={<Destinos />} />
            </Routes>
        </MemoryRouter>
    )

    expect(await screen.findByText('Bienvenido a TILL Airlines')).toBeInTheDocument()

    const enlace = screen.getByRole('link', { name: 'Explorar destinos' })

    await user.click(enlace)

    expect(screen.getByText('DESTINOS')).toBeInTheDocument()
})