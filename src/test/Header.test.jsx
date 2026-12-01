import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Destinos from '../components/pages/Destinos.jsx'
import userEvent from '@testing-library/user-event'

test('el header se renderiza correctamente', async () => {
    render(
        <MemoryRouter >
            <Header />
        </MemoryRouter>
    )

    expect(await screen.findByText('Inicio')).toBeInTheDocument()
    expect(screen.getByText('Destinos')).toBeInTheDocument()
})

test('el boton destinos lo direcciona a la pagina destinos', async () => {
    const user = userEvent.setup()

    render(
        <MemoryRouter >
            <Header />
            <Routes>
                <Route path="/destinos" element={<Destinos />} />
            </Routes>
        </MemoryRouter>
    )

    const enlace = screen.getByRole('link', { name: 'Destinos' })

    await user.click(enlace)

    expect(screen.getByText('DESTINOS')).toBeInTheDocument()
})