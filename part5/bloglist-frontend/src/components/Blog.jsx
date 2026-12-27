import { useNavigate } from 'react-router-dom'
import { Paper, Button } from '@mui/material'

const Blog = ({ blog, handleLike, handleDelete, user }) => {
  const navigate = useNavigate()

  if (!blog) {
    return null
  }

  const showRemove = user && blog.user && blog.user.username === user.username

  const onDelete = async () => {
    const deleted = await handleDelete(blog)
    if (deleted) {
      navigate('/')
    }
  }

  return (
    <Paper style={{ padding: 16, marginTop: 16 }}>
      <h2>
        {blog.title} by {blog.author}
      </h2>
      <div style={{ marginBottom: 8 }}>
        <a href={blog.url}>{blog.url}</a>
      </div>
      <div style={{ marginBottom: 8 }}>
        likes {blog.likes}{' '}
        {user && (
          <Button
            variant="contained"
            size="small"
            onClick={() => handleLike(blog)}
          >
            like
          </Button>
        )}
      </div>
      {blog.user && (
        <div style={{ marginBottom: 8 }}>added by {blog.user.name}</div>
      )}
      {showRemove && (
        <Button
          variant="outlined"
          color="error"
          size="small"
          onClick={onDelete}
        >
          remove
        </Button>
      )}
    </Paper>
  )
}

export default Blog