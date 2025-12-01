// User registration
app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;
  // In real app, save to database
  res.json({ 
    message: 'User registered successfully!',
    user: { id: 1, name, email }
  });
});

// User login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  // In real app, verify credentials
  res.json({ 
    message: 'Login successful!',
    user: { id: 1, name: "Test User", email },
    token: 'mock-jwt-token'
  });
});

// Create order
app.post('/api/orders', (req, res) => {
  const { products, totalAmount, user } = req.body;
  res.json({ 
    message: 'Order placed successfully!',
    orderId: Math.random().toString(36).substr(2, 9),
    totalAmount,
    estimatedDelivery: '3-5 business days'
  });
});