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

server.use(router)

server.listen(3010, () => {})