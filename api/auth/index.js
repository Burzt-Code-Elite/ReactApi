// POST /api/auth - Login/Authentication
// GET /api/auth - Get auth status

export default function handler(req, res) {
  const { method, body } = req;

  if (method === 'GET') {
    // Check auth status (mock implementation)
    const authStatus = {
      isAuthenticated: false,
      user: null,
      message: 'Not authenticated'
    };

    return res.status(200).json(authStatus);
  }

  if (method === 'POST') {
    const { username, password, action } = body;

    if (!username || !password) {
      return res.status(400).json({ 
        error: 'Username and password are required' 
      });
    }

    if (action === 'login') {
      // Mock login logic
      if (username === 'admin' && password === 'password') {
        const authResponse = {
          success: true,
          user: {
            id: '1',
            username: 'admin',
            email: 'admin@example.com'
          },
          token: 'mock-jwt-token-12345',
          message: 'Login successful'
        };

        return res.status(200).json(authResponse);
      } else {
        return res.status(401).json({ 
          success: false,
          message: 'Invalid username or password' 
        });
      }
    }

    if (action === 'register') {
      // Mock registration logic
      const newUser = {
        success: true,
        user: {
          id: Date.now().toString(),
          username,
          email: `${username}@example.com`
        },
        token: 'mock-jwt-token-' + Date.now(),
        message: 'Registration successful'
      };

      return res.status(201).json(newUser);
    }

    return res.status(400).json({ 
      error: 'Action must be either "login" or "register"' 
    });
  }

  // Method not allowed
  res.setHeader('Allow', ['GET', 'POST']);
  return res.status(405).json({ error: 'Method not allowed' });
}