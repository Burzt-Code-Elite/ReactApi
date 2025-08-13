// GET /api/posts/123 - Get specific post
// PUT /api/posts/123 - Update specific post  
// DELETE /api/posts/123 - Delete specific post

export default function handler(req, res) {
  const { method, query, body } = req;
  const { id } = query;

  // Mock data for demonstration
  const mockPost = {
    id,
    title: 'Sample Post Title',
    content: 'This is the content of the post...',
    author: 'john_doe',
    createdAt: '2025-01-01T10:00:00.000Z',
    updatedAt: '2025-01-01T10:00:00.000Z',
    tags: ['sample', 'demo']
  };

  if (method === 'GET') {
    return res.status(200).json(mockPost);
  }

  if (method === 'PUT') {
    const { title, content, tags } = body;

    if (!title && !content && !tags) {
      return res.status(400).json({ 
        error: 'At least one field (title, content, or tags) must be provided' 
      });
    }

    const updatedPost = {
      ...mockPost,
      ...(title && { title }),
      ...(content && { content }),
      ...(tags && { tags }),
      updatedAt: new Date().toISOString()
    };

    return res.status(200).json(updatedPost);
  }

  if (method === 'DELETE') {
    return res.status(200).json({ 
      message: `Post with ID ${id} has been deleted successfully` 
    });
  }

  // Method not allowed
  res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
  return res.status(405).json({ error: 'Method not allowed' });
}