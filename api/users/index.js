// GET /api/users - Get all users
// GET /api/users?id=123 - Get user by ID

export default function handler(req, res) {
  const { method, query } = req;

  if (method === 'GET') {
    // If ID is provided, get specific user
    if (query.id) {
      const user = {
        id: query.id,
        username: `user${query.id}`,
        email: `user${query.id}@example.com`,
        createdAt: new Date().toISOString()
      };
      
      return res.status(200).json(user);
    }

    // Otherwise, get all users
    const users = [
      {
        id: '1',
        username: 'john_doe',
        email: 'john@example.com',
        createdAt: '2025-01-01T00:00:00.000Z'
      },
      {
        id: '2',
        username: 'jane_smith',
        email: 'jane@example.com',
        createdAt: '2025-01-02T00:00:00.000Z'
      },
      {
        id: '3',
        username: 'bob_wilson',
        email: 'bob@example.com',
        createdAt: '2025-01-03T00:00:00.000Z'
      }
    ];

    return res.status(200).json(users);
  }

  // Method not allowed
  res.setHeader('Allow', ['GET']);
  return res.status(405).json({ error: 'Method not allowed' });
}