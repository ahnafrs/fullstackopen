const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await request.post('/api/users', {
      data: {
        name: 'Ahnaf',
        username: 'ahnaf',
        password: 'password123',
      },
    })

    await page.goto('/')
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'ahnaf', 'password123')
      await expect(page.getByText('Ahnaf logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'ahnaf', 'wrong')
      await expect(page.getByText('wrong username or password')).toBeVisible()
      await expect(page.getByText('Ahnaf logged in')).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'ahnaf', 'password123')
      await expect(page.getByText('Ahnaf logged in')).toBeVisible()
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(
        page,
        'Playwright Blog',
        'Test Author',
        'https://example.com'
      )

      await expect(
        page.getByRole('link', { name: 'Playwright Blog' })
      ).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(
        page,
        'Likeable Blog',
        'Test Author',
        'https://example.com'
      )

      await page.getByRole('link', { name: 'Likeable Blog' }).click()
      await page.getByRole('button', { name: 'like' }).click()

      await expect(page.getByText('likes 1')).toBeVisible()
    })

    test('the user who added the blog can delete it', async ({ page }) => {
      await createBlog(
        page,
        'Deletable Blog',
        'Test Author',
        'https://example.com'
      )

      await page.getByRole('link', { name: 'Deletable Blog' }).click()
      page.on('dialog', (dialog) => dialog.accept())
      await page.getByRole('button', { name: 'remove' }).click()

      await expect(
        page.getByRole('link', { name: 'Deletable Blog' })
      ).not.toBeVisible()
    })
  })
})