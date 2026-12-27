import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Blog from './Blog'

describe('<Blog />', () => {
  const blog = {
    title: 'React patterns',
    author: 'Michael Chan',
    url: 'https://reactpatterns.com/',
    likes: 7,
    user: {
      username: 'ahnaf',
      name: 'Ahnaf',
    },
  }

  test('displays blog info and likes to unauthenticated users without buttons', () => {
    render(
      <MemoryRouter>
        <Blog blog={blog} user={null} />
      </MemoryRouter>
    )

    expect(screen.getByText('React patterns', { exact: false })).toBeDefined()
    expect(screen.getByText('Michael Chan', { exact: false })).toBeDefined()
    expect(screen.getByText('https://reactpatterns.com/')).toBeDefined()
    expect(screen.getByText('likes 7', { exact: false })).toBeDefined()
    expect(screen.queryByRole('button', { name: 'like' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()
  })

  test('shows only like button to authenticated user who is not the creator', () => {
    const otherUser = { username: 'other', name: 'Other User' }

    render(
      <MemoryRouter>
        <Blog blog={blog} user={otherUser} />
      </MemoryRouter>
    )

    expect(screen.getByRole('button', { name: 'like' })).toBeDefined()
    expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()
  })

  test('shows both like and delete buttons to the blog creator', () => {
    const creator = { username: 'ahnaf', name: 'Ahnaf' }

    render(
      <MemoryRouter>
        <Blog blog={blog} user={creator} />
      </MemoryRouter>
    )

    expect(screen.getByRole('button', { name: 'like' })).toBeDefined()
    expect(screen.getByRole('button', { name: 'remove' })).toBeDefined()
  })
})