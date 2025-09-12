/*
    Bu json-server'ın yapabildiklerini arttırmak için oluşturuldu.
    Klasik auth işlemlerini zenginleştirmek için oluşturuldu.
*/
const jsonServer = require('json-server')
const server = jsonServer.create()
// Statik verilerin tutulduğu dosyayı import eder.
const router = jsonServer.router('db.json')
const middlewares = jsonServer.defaults()
// JWT token işlemlerini simüle edebilmek için yardımcı kütüphane.
const crypto = require('crypto')

server.use(middlewares)
server.use(jsonServer.bodyParser)

// JWT token oluşturan fonksiyon
const generateToken = (userId) => {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64')
  const payload = Buffer.from(JSON.stringify({ 
    userId, 
    exp: Date.now() + (24 * 60 * 60 * 1000)
  })).toString('base64')
  const signature = crypto.randomBytes(32).toString('base64')
  
  return `${header}.${payload}.${signature}`
}

// Email validasyonu yapan fonksiyon
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

server.post('/auth/register', (req, res) => {
  const { name, email, password } = req.body
  
  if (!name || !email || !password) {
    return res.status(400).json({ 
      error: 'Name, email and password are required' 
    })
  }
  
  if (!isValidEmail(email)) {
    return res.status(400).json({ 
      error: 'Invalid email format' 
    })
  }
  
  if (password.length < 6) {
    return res.status(400).json({ 
      error: 'Password must be at least 6 characters' 
    })
  }
  
  const db = router.db
  
  const existingUser = db.get('users').find({ email }).value()
  if (existingUser) {
    return res.status(400).json({ 
      error: 'User with this email already exists' 
    })
  }
  
  const newUser = {
    id: Date.now(),
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password
  }
  
  db.get('users').push(newUser).write()
  
  const token = generateToken(newUser.id)
  
  res.status(201).json({ 
    message: 'User created successfully',
    token,
    user: { 
      id: newUser.id, 
      name: newUser.name, 
      email: newUser.email 
    }
  })
})

server.post('/auth/login', (req, res) => {
  const { email, password } = req.body
  
  if (!email || !password) {
    return res.status(400).json({ 
      error: 'Email and password are required' 
    })
  }
  
  const db = router.db
  
  const user = db.get('users')
    .find({ 
      email: email.toLowerCase().trim(), 
      password 
    }).value()
  
  if (!user) {
    return res.status(401).json({ 
      error: 'Invalid email or password' 
    })
  }
  
  const token = generateToken(user.id)
  
  res.json({
    message: 'Login successful',
    token,
    user: { 
      id: user.id, 
      name: user.name, 
      email: user.email 
    }
  })
})

server.get('/auth/me', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' })
  }
  
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
    
    if (payload.exp < Date.now()) {
      return res.status(401).json({ error: 'Token expired' })
    }
    
    const db = router.db
    const user = db.get('users').find({ id: payload.userId }).value()
    
    if (!user) {
      return res.status(401).json({ error: 'User not found' })
    }
    
    res.json({
      user: { 
        id: user.id, 
        name: user.name, 
        email: user.email 
      }
    })
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

server.put('/auth/profile', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' })
  }
  
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
    
    if (payload.exp < Date.now()) {
      return res.status(401).json({ error: 'Token expired' })
    }
    
    const db = router.db
    const user = db.get('users').find({ id: payload.userId }).value()
    
    if (!user) {
      return res.status(401).json({ error: 'User not found' })
    }
    
    const { name, email } = req.body
    
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' })
    }
    
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Invalid email format' })
    }
    
    // Check if email is already taken by another user
    const existingUser = db.get('users')
      .find({ email: email.toLowerCase().trim() })
      .value()
    
    if (existingUser && existingUser.id !== payload.userId) {
      return res.status(400).json({ error: 'Email is already taken' })
    }
    
    // Update user
    db.get('users')
      .find({ id: payload.userId })
      .assign({
        name: name.trim(),
        email: email.toLowerCase().trim()
      })
      .write()
    
    const updatedUser = db.get('users').find({ id: payload.userId }).value()
    
    res.json({
      message: 'Profile updated successfully',
      user: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email
      }
    })
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

server.get('/products/search', (req, res) => {
  const { q } = req.query
  
  if (!q || q.trim() === '') {
    return res.status(400).json({ 
      error: 'Search query is required' 
    })
  }
  
  const db = router.db
  const allProducts = db.get('products').value()
  
  const searchQuery = q.toLowerCase().trim()
  
  const filteredProducts = allProducts.filter(product => 
    product.title.toLowerCase().includes(searchQuery)
  )
  
  res.json(filteredProducts)
})

server.post('/orders', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' })
  }
  
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
    
    if (payload.exp < Date.now()) {
      return res.status(401).json({ error: 'Token expired' })
    }
    
    const db = router.db
    const user = db.get('users').find({ id: payload.userId }).value()
    
    if (!user) {
      return res.status(401).json({ error: 'User not found' })
    }
    
    const { items, totalAmount } = req.body
    
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order items are required' })
    }
    
    if (!totalAmount || totalAmount <= 0) {
      return res.status(400).json({ error: 'Total amount must be greater than 0' })
    }
    
    const newOrder = {
      id: Date.now(),
      userId: user.id,
      items: items.map(item => ({
        productId: item.id,
        title: item.title,
        price: item.price,
        quantity: item.quantity
      })),
      totalAmount,
      status: 'completed',
      date: new Date().toISOString()
    }
    
    db.get('orders').push(newOrder).write()
    
    res.status(201).json({
      message: 'Order created successfully',
      order: newOrder
    })
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

server.get('/orders/user/:userId', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  const { userId } = req.params
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' })
  }
  
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
    
    if (payload.exp < Date.now()) {
      return res.status(401).json({ error: 'Token expired' })
    }
    
    if (payload.userId !== parseInt(userId)) {
      return res.status(403).json({ error: 'Access denied' })
    }
    
    const db = router.db
    const userOrders = db.get('orders')
      .filter({ userId: parseInt(userId) })
      .orderBy(['date'], ['desc'])
      .value()
    
    res.json(userOrders)
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

server.get('/orders/:orderId', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  const { orderId } = req.params
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' })
  }
  
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
    
    if (payload.exp < Date.now()) {
      return res.status(401).json({ error: 'Token expired' })
    }
    
    const db = router.db
    const order = db.get('orders').find({ id: parseInt(orderId) }).value()
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }
    
    // Check if order belongs to the authenticated user
    if (order.userId !== payload.userId) {
      return res.status(403).json({ error: 'Access denied' })
    }
    
    res.json(order)
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

server.get('/addresses/user/:userId', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  const { userId } = req.params
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' })
  }
  
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
    
    if (payload.exp < Date.now()) {
      return res.status(401).json({ error: 'Token expired' })
    }
    
    if (payload.userId !== parseInt(userId)) {
      return res.status(403).json({ error: 'Access denied' })
    }
    
    const db = router.db
    const userAddresses = db.get('addresses')
      .filter({ userId: parseInt(userId) })
      .value()
    
    res.json(userAddresses)
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

server.post('/addresses', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' })
  }
  
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
    
    if (payload.exp < Date.now()) {
      return res.status(401).json({ error: 'Token expired' })
    }
    
    const db = router.db
    const user = db.get('users').find({ id: payload.userId }).value()
    
    if (!user) {
      return res.status(401).json({ error: 'User not found' })
    }
    
    const { name, address, city } = req.body
    
    if (!name || !address || !city) {
      return res.status(400).json({ error: 'Name, address and city are required' })
    }
    
    const newAddress = {
      id: Date.now(),
      userId: user.id,
      name: name.trim(),
      address: address.trim(),
      city: city.trim(),
      createdAt: new Date().toISOString()
    }
    
    db.get('addresses').push(newAddress).write()
    
    res.status(201).json({
      message: 'Address created successfully',
      address: newAddress
    })
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

server.delete('/addresses/:id', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  const { id } = req.params
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' })
  }
  
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
    
    if (payload.exp < Date.now()) {
      return res.status(401).json({ error: 'Token expired' })
    }
    
    const db = router.db
    const address = db.get('addresses').find({ id: parseInt(id) }).value()
    
    if (!address) {
      return res.status(404).json({ error: 'Address not found' })
    }
    
    if (address.userId !== payload.userId) {
      return res.status(403).json({ error: 'Access denied' })
    }
    
    db.get('addresses').remove({ id: parseInt(id) }).write()
    
    res.json({ message: 'Address deleted successfully' })
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

server.get('/wishlists/user/:userId', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  const { userId } = req.params
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' })
  }
  
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
    
    if (payload.exp < Date.now()) {
      return res.status(401).json({ error: 'Token expired' })
    }
    
    if (payload.userId !== parseInt(userId)) {
      return res.status(403).json({ error: 'Access denied' })
    }
    
    const db = router.db
    const userWishlists = db.get('wishlists')
      .filter({ userId: parseInt(userId) })
      .orderBy(['createdAt'], ['desc'])
      .value()
    
    // Get product details for each wishlist item
    const wishlistsWithProducts = userWishlists.map(wishlist => {
      const product = db.get('products').find({ id: wishlist.productId }).value()
      return {
        ...wishlist,
        product
      }
    }).filter(item => item.product)
    
    res.json(wishlistsWithProducts)
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

server.post('/wishlists', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' })
  }
  
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
    
    if (payload.exp < Date.now()) {
      return res.status(401).json({ error: 'Token expired' })
    }
    
    const db = router.db
    const user = db.get('users').find({ id: payload.userId }).value()
    
    if (!user) {
      return res.status(401).json({ error: 'User not found' })
    }
    
    const { productId } = req.body
    
    if (!productId) {
      return res.status(400).json({ error: 'Product ID is required' })
    }
    
    // Check if product exists
    const product = db.get('products').find({ id: parseInt(productId) }).value()
    if (!product) {
      return res.status(404).json({ error: 'Product not found' })
    }
    
    // Check if already in wishlist
    const existingWishlist = db.get('wishlists')
      .find({ userId: user.id, productId: parseInt(productId) })
      .value()
    
    if (existingWishlist) {
      return res.status(400).json({ error: 'Product already in wishlist' })
    }
    
    const newWishlist = {
      id: Date.now(),
      userId: user.id,
      productId: parseInt(productId),
      createdAt: new Date().toISOString()
    }
    
    db.get('wishlists').push(newWishlist).write()
    
    res.status(201).json({
      message: 'Product added to wishlist',
      wishlist: {
        ...newWishlist,
        product
      }
    })
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

server.delete('/wishlists/:userId/:productId', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  const { userId, productId } = req.params
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' })
  }
  
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
    
    if (payload.exp < Date.now()) {
      return res.status(401).json({ error: 'Token expired' })
    }
    
    if (payload.userId !== parseInt(userId)) {
      return res.status(403).json({ error: 'Access denied' })
    }
    
    const db = router.db
    const wishlist = db.get('wishlists')
      .find({ userId: parseInt(userId), productId: parseInt(productId) })
      .value()
    
    if (!wishlist) {
      return res.status(404).json({ error: 'Wishlist item not found' })
    }
    
    db.get('wishlists')
      .remove({ userId: parseInt(userId), productId: parseInt(productId) })
      .write()
    
    res.json({ message: 'Product removed from wishlist' })
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

server.use(router)

server.listen(3010, () => {})