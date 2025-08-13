// GET /api/posts - Get all posts
// POST /api/posts - Create a new post

export default function handler(req, res) {
  const { method, body } = req;

  if (method === 'GET') {
    const posts = [
      {
        id: '1',
        title: 'Getting Started with React',
        content: 'React is a powerful JavaScript library for building user interfaces...',
        author: 'john_doe',
        createdAt: '2025-01-01T10:00:00.000Z',
        tags: ['react', 'javascript', 'frontend']
      },
      {
        id: '2',
        title: 'Node.js API Best Practices',
        content: 'Building robust APIs with Node.js requires following certain patterns...',
        author: 'jane_smith',
        createdAt: '2025-01-02T14:30:00.000Z',
        tags: ['nodejs', 'api', 'backend']
      },
      {
        id: '3',
        title: 'Database Design Fundamentals',
        content: 'Proper database design is crucial for application performance...',
        author: 'bob_wilson',
        createdAt: '2025-01-03T09:15:00.000Z',
        tags: ['database', 'design', 'sql']
      }
    ];

    return res.status(200).json(posts);
  }

  if (method === 'POST') {
    const { title, content, author, tags } = body;

    if (!title || !content || !author) {
      return res.status(400).json({ 
        error: 'Missing required fields: title, content, and author are required' 
      });
    }

    const newPost = {
      id: Date.now().toString(),
      title,
      content,
      author,
      tags: tags || [],
      createdAt: new Date().toISOString()
    };

    return res.status(201).json(newPost);
  }

  // Method not allowed
  res.setHeader('Allow', ['GET', 'POST']);
  return res.status(405).json({ error: 'Method not allowed' });
}