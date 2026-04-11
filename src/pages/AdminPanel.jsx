import React, { useState, useEffect } from 'react'
import { Briefcase, BookOpen, MessageSquare, Mail, MessageCircle, LogOut, Plus, Edit, Trash2, Send } from 'lucide-react'

const ADMIN_CREDENTIALS = {
  email: 'theguardadmin@gmail.com',
  password: 'Theguardadmin2023@'
}

const STORAGE_KEYS = {
  opportunities: 'volunteer_applications',
  books: 'guard_family_books',
  messages: 'contact_submissions',
  subscribers: 'newsletter_subscriptions',
  chat: 'admin_internal_chat'
}

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [activeTab, setActiveTab] = useState('opportunities')
  const [opportunities, setOpportunities] = useState([])
  const [books, setBooks] = useState([])
  const [messages, setMessages] = useState([])
  const [subscribers, setSubscribers] = useState([])
  const [chatMessages, setChatMessages] = useState([])
  const [newChatMessage, setNewChatMessage] = useState('')
  const [editingItem, setEditingItem] = useState(null)

  // Load data on mount
  useEffect(() => {
    const savedOpportunities = localStorage.getItem(STORAGE_KEYS.opportunities)
    if (savedOpportunities) setOpportunities(JSON.parse(savedOpportunities))

    const savedBooks = localStorage.getItem(STORAGE_KEYS.books)
    if (savedBooks) setBooks(JSON.parse(savedBooks))

    const savedMessages = localStorage.getItem(STORAGE_KEYS.messages)
    if (savedMessages) setMessages(JSON.parse(savedMessages))

    const savedSubscribers = localStorage.getItem(STORAGE_KEYS.subscribers)
    if (savedSubscribers) setSubscribers(JSON.parse(savedSubscribers))

    const savedChat = localStorage.getItem(STORAGE_KEYS.chat)
    if (savedChat) setChatMessages(JSON.parse(savedChat))
  }, [])

  const handleLogin = (e) => {
    e.preventDefault()
    if (loginForm.email === ADMIN_CREDENTIALS.email &&
        loginForm.password === ADMIN_CREDENTIALS.password) {
      setIsAuthenticated(true)
    } else {
      alert('Invalid credentials')
    }
  }

  const saveBooks = (newBooks) => {
    setBooks(newBooks)
    localStorage.setItem(STORAGE_KEYS.books, JSON.stringify(newBooks))
  }

  const addBook = (book) => {
    const newBooks = [...books, { ...book, id: Date.now(), type: 'book' }]
    saveBooks(newBooks)
  }

  const updateBook = (id, updatedBook) => {
    const newBooks = books.map(book =>
      book.id === id ? { ...book, ...updatedBook } : book
    )
    saveBooks(newBooks)
    setEditingItem(null)
  }

  const deleteBook = (id) => {
    const newBooks = books.filter(book => book.id !== id)
    saveBooks(newBooks)
  }

  const sendChatMessage = () => {
    if (newChatMessage.trim()) {
      const message = {
        id: Date.now(),
        text: newChatMessage.trim(),
        sender: 'Admin',
        timestamp: new Date().toISOString()
      }
      const newMessages = [...chatMessages, message]
      setChatMessages(newMessages)
      localStorage.setItem(STORAGE_KEYS.chat, JSON.stringify(newMessages))
      setNewChatMessage('')
    }
  }

  const tabs = [
    { id: 'opportunities', label: 'Opportunities', icon: Briefcase },
    { id: 'library', label: 'Library', icon: BookOpen },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'subscribers', label: 'Subscribers', icon: Mail },
    { id: 'chat', label: 'Internal Chat', icon: MessageCircle }
  ]

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Admin Panel Login
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Access the admin dashboard
            </p>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div className="rounded-md shadow-sm -space-y-px">
              <div>
                <input
                  type="email"
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                  placeholder="Email address"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                />
              </div>
              <div>
                <input
                  type="password"
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                  placeholder="Password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                />
              </div>
            </div>
            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Sign in
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
            </div>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-indigo-500 text-indigo-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-4 h-4 inline mr-2" />
                    {tab.label}
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="mt-8">
            {activeTab === 'opportunities' && (
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Volunteer Applications</h3>
                <div className="space-y-4">
                  {opportunities.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No volunteer applications yet.</p>
                  ) : (
                    opportunities.map((app, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-medium">{app.name}</h4>
                            <p className="text-sm text-gray-600">{app.email}</p>
                            <p className="text-sm text-gray-500">Applied: {new Date(app.submittedAt || Date.now()).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <p className="text-sm"><strong>Role:</strong> {app.role}</p>
                            <p className="text-sm"><strong>Availability:</strong> {app.availability}</p>
                          </div>
                        </div>
                        <div className="mt-3">
                          <p className="text-sm"><strong>Motivation:</strong></p>
                          <p className="text-sm text-gray-600 mt-1">{app.motivation}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'library' && (
              <div className="bg-white shadow rounded-lg p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Library Management</h3>
                  <button
                    onClick={() => setEditingItem({ type: 'book', data: {} })}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Book
                  </button>
                </div>
                <div className="space-y-4">
                  {books.map((book) => (
                    <div key={book.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-medium">{book.title}</h4>
                          <p className="text-sm text-gray-600">by {book.author} • {book.category}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => setEditingItem({ type: 'book', data: book })}
                            className="text-indigo-600 hover:text-indigo-900"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteBook(book.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">{book.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Form Submissions</h3>
                <div className="space-y-4">
                  {messages.length === 0 ? (
                    <p className="text-gray-500">No messages yet.</p>
                  ) : (
                    messages.map((message) => (
                      <div key={message.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium">{message.subject}</h4>
                          <span className="text-sm text-gray-500">{message.reason}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{message.message}</p>
                        <div className="text-xs text-gray-500">
                          From: {message.first_name} {message.last_name} ({message.email})
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'subscribers' && (
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Newsletter Subscribers</h3>
                <div className="space-y-4">
                  {subscribers.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No subscribers yet.</p>
                  ) : (
                    subscribers.map((subscriber, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium">{subscriber.name || 'Anonymous'}</h4>
                            <p className="text-sm text-gray-600">{subscriber.email}</p>
                            <p className="text-sm text-gray-500">Subscribed: {new Date(subscriber.subscribedAt).toLocaleDateString()}</p>
                          </div>
                          <span className="text-sm px-2 py-1 rounded bg-green-100 text-green-800">
                            Active
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'chat' && (
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Internal Chat</h3>
                <div className="h-96 flex flex-col">
                  <div className="flex-1 overflow-y-auto mb-4 p-4 border border-gray-200 rounded-lg">
                    {chatMessages.map((message) => (
                      <div key={message.id} className="mb-2">
                        <div className="flex items-start">
                          <span className="font-medium text-sm text-indigo-600 mr-2">{message.sender}:</span>
                          <span className="text-sm">{message.text}</span>
                        </div>
                        <span className="text-xs text-gray-500 ml-16">
                          {new Date(message.timestamp).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex">
                    <input
                      type="text"
                      value={newChatMessage}
                      onChange={(e) => setNewChatMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                      placeholder="Type a message..."
                      className="flex-1 border border-gray-300 rounded-l-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <button
                      onClick={sendChatMessage}
                      className="bg-indigo-600 text-white px-4 py-2 rounded-r-md hover:bg-indigo-700"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {editingItem && (
        <EditModal
          item={editingItem}
          onSave={(data) => {
            if (editingItem.type === 'book') {
              if (editingItem.data.id) {
                updateBook(editingItem.data.id, data)
              } else {
                addBook(data)
              }
            }
          }}
          onClose={() => setEditingItem(null)}
        />
      )}
    </div>
  )
}

// Edit Modal Component
function EditModal({ item, onSave, onClose }) {
  const [formData, setFormData] = useState(item.data)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  if (item.type === 'book') {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">{item.data.id ? 'Edit' : 'Add'} Opportunity</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title *</label>
                <input
                  type="text"
                  value={formData.title || ''}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Type *</label>
                <select
                  value={formData.type || 'Job'}
                  onChange={(e) => handleChange('type', e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  required
                >
                  <option value="Job">Job</option>
                  <option value="Internship">Internship</option>
                  <option value="Scholarship">Scholarship</option>
                  <option value="Fellowship">Fellowship</option>
                  <option value="Program">Program</option>
                  <option value="Volunteer">Volunteer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Location</label>
                <input
                  type="text"
                  value={formData.location || ''}
                  onChange={(e) => handleChange('location', e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Deadline *</label>
                <input
                  type="date"
                  value={formData.deadline || ''}
                  onChange={(e) => handleChange('deadline', e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description *</label>
                <textarea
                  value={formData.description || ''}
                  onChange={(e) => handleChange('description', e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 h-24"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Eligibility</label>
                <textarea
                  value={formData.eligibility || ''}
                  onChange={(e) => handleChange('eligibility', e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 h-20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Apply Link</label>
                <input
                  type="url"
                  value={formData.applyLink || ''}
                  onChange={(e) => handleChange('applyLink', e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700">
                  Save
                </button>
                <button type="button" onClick={onClose} className="flex-1 border border-gray-300 py-2 px-4 rounded hover:bg-gray-50">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    )
  }

  if (item.type === 'book') {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">{item.data.id ? 'Edit' : 'Add'} Book</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title *</label>
                <input
                  type="text"
                  value={formData.title || ''}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Author *</label>
                <input
                  type="text"
                  value={formData.author || ''}
                  onChange={(e) => handleChange('author', e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Category *</label>
                <select
                  value={formData.category || 'Fiction'}
                  onChange={(e) => handleChange('category', e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  required
                >
                  <option value="Fiction">Fiction</option>
                  <option value="Non-Fiction">Non-Fiction</option>
                  <option value="Education">Education</option>
                  <option value="Health">Health</option>
                  <option value="Technology">Technology</option>
                  <option value="Leadership">Leadership</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description *</label>
                <textarea
                  value={formData.description || ''}
                  onChange={(e) => handleChange('description', e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 h-24"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Link *</label>
                <input
                  type="url"
                  value={formData.link || ''}
                  onChange={(e) => handleChange('link', e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  required
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700">
                  Save
                </button>
                <button type="button" onClick={onClose} className="flex-1 border border-gray-300 py-2 px-4 rounded hover:bg-gray-50">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    )
  }

  return null
}