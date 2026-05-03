import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App.jsx'

describe('Personal Project Showcase App', () => {
  test('renders the landing heading and add project form', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: /personal project showcase app/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/search projects/i)).toBeInTheDocument()
  })

  test('adds a new project and displays it in the project list', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/title/i), 'New Client Work')
    await user.type(
      screen.getByLabelText(/description/i),
      'A fresh responsive campaign executed for a launch.',
    )
    await user.click(screen.getByRole('button', { name: /add/i }))

    expect(await screen.findByText(/New Client Work/i)).toBeInTheDocument()
    expect(screen.getByText(/A fresh responsive campaign executed for a launch./i)).toBeInTheDocument()
  })

  test('filters projects using the search bar', async () => {
    const user = userEvent.setup()
    render(<App />)

    const searchInput = screen.getByPlaceholderText(/search projects/i)
    await user.type(searchInput, 'Brand')

    expect(screen.getByText(/Brand Refresh/i)).toBeInTheDocument()
    expect(screen.queryByText(/Product Launch Campaign/i)).not.toBeInTheDocument()
  })
})
