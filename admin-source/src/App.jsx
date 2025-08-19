import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'
import { 
  Settings, 
  Home, 
  Package, 
  Users, 
  BarChart3, 
  MessageSquare, 
  Phone,
  LogOut,
  Save,
  Eye,
  Edit,
  Plus,
  Trash2,
  CheckCircle,
  AlertCircle,
  CreditCard,
  Mail,
  Download
} from 'lucide-react'
import './App.css'

const API_BASE = '/api'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [content, setContent] = useState({})
  const [activeTab, setActiveTab] = useState('dashboard')
  const [message, setMessage] = useState({ type: '', text: '' })
  const [changePassword, setChangePassword] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [paymentSettings, setPaymentSettings] = useState({
    bank_account: {
      bank_name: '',
      account_number: '',
      account_holder: '',
      branch: ''
    },
    momo: {
      phone: '',
      name: ''
    },
    zalopay: {
      phone: '',
      name: ''
    },
    payment_content_template: '',
    qr_settings: {
      enabled: true,
      bank_qr_template: '',
      bank_code: ''
    }
  })

  // Check authentication status on mount
  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await fetch(`${API_BASE}/auth/check`, {
        credentials: 'include'
      })
      const data = await response.json()
      setIsAuthenticated(data.authenticated)
      if (data.authenticated) {
        loadContent()
      }
    } catch (error) {
      console.error('Auth check failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadContent = async () => {
    try {
      const response = await fetch(`${API_BASE}/content`, {
        credentials: 'include'
      })
      if (response.ok) {
        const data = await response.json()
        setContent(data)
      }
    } catch (error) {
      console.error('Failed to load content:', error)
    }
  }

  const showMessage = (type, text) => {
    setMessage({ type, text })
    setTimeout(() => setMessage({ type: '', text: '' }), 3000)
  }

  const loadPaymentSettings = async () => {
    try {
      const response = await fetch(`${API_BASE}/payment-settings`, {
        credentials: 'include'
      })
      if (response.ok) {
        const data = await response.json()
        setPaymentSettings(data)
      }
    } catch (error) {
      console.error('Failed to load payment settings:', error)
    }
  }

  const savePaymentSettings = async () => {
    try {
      const response = await fetch(`${API_BASE}/payment-settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(paymentSettings)
      })
      
      if (response.ok) {
        showMessage('success', 'Cài đặt thanh toán đã được lưu thành công!')
      } else {
        showMessage('error', 'Có lỗi xảy ra khi lưu cài đặt thanh toán')
      }
    } catch (error) {
      console.error('Failed to save payment settings:', error)
      showMessage('error', 'Không thể kết nối đến server')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p>Đang tải...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginForm onLogin={() => { setIsAuthenticated(true); loadContent(); }} showMessage={showMessage} />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl font-bold text-gray-900">Farms 2 Tables Admin</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open('/', '_blank')}
              >
                <Eye className="w-4 h-4 mr-2" />
                Xem Landing Page
              </Button>
              <LogoutButton onLogout={() => setIsAuthenticated(false)} />
            </div>
          </div>
        </div>
      </header>

      {/* Message Alert */}
      {message.text && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <Alert className={message.type === 'success' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
            {message.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
            <AlertDescription>{message.text}</AlertDescription>
          </Alert>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-8">
            <TabsTrigger value="dashboard">
              <Home className="w-4 h-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="hero">
              <Edit className="w-4 h-4 mr-2" />
              Hero Section
            </TabsTrigger>
            <TabsTrigger value="packages">
              <Package className="w-4 h-4 mr-2" />
              Gói Đăng Ký
            </TabsTrigger>
            <TabsTrigger value="testimonials">
              <MessageSquare className="w-4 h-4 mr-2" />
              Đánh Giá
            </TabsTrigger>
            <TabsTrigger value="stats">
              <BarChart3 className="w-4 h-4 mr-2" />
              Thống Kê
            </TabsTrigger>
            <TabsTrigger value="contact">
              <Phone className="w-4 h-4 mr-2" />
              Liên Hệ
            </TabsTrigger>
            <TabsTrigger value="submissions">
              <Users className="w-4 h-4 mr-2" />
              Danh Sách
            </TabsTrigger>
            <TabsTrigger value="payment">
              <CreditCard className="w-4 h-4 mr-2" />
              Thanh Toán
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="w-4 h-4 mr-2" />
              Cài Đặt
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <Dashboard content={content} />
          </TabsContent>

          <TabsContent value="hero">
            <HeroEditor content={content} setContent={setContent} showMessage={showMessage} />
          </TabsContent>

          <TabsContent value="packages">
            <PackagesEditor content={content} setContent={setContent} showMessage={showMessage} />
          </TabsContent>

          <TabsContent value="testimonials">
            <TestimonialsEditor content={content} setContent={setContent} showMessage={showMessage} />
          </TabsContent>

          <TabsContent value="stats">
            <StatsEditor content={content} setContent={setContent} showMessage={showMessage} />
          </TabsContent>

          <TabsContent value="contact">
            <ContactEditor content={content} setContent={setContent} showMessage={showMessage} />
          </TabsContent>

          <TabsContent value="submissions">
            <SubmissionsViewer showMessage={showMessage} />
          </TabsContent>

          <TabsContent value="payment">
            <PaymentSettingsEditor paymentSettings={paymentSettings} setPaymentSettings={setPaymentSettings} showMessage={showMessage} loadPaymentSettings={loadPaymentSettings} savePaymentSettings={savePaymentSettings} />
          </TabsContent>

          <TabsContent value="settings">
            <SettingsPanel changePassword={changePassword} setChangePassword={setChangePassword} handleChangePassword={handleChangePassword} showMessage={showMessage} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

// Login Form Component
function LoginForm({ onLogin, showMessage }) {
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(credentials)
      })

      if (response.ok) {
        onLogin()
        showMessage('success', 'Đăng nhập thành công!')
      } else {
        showMessage('error', 'Thông tin đăng nhập không chính xác')
      }
    } catch (error) {
      showMessage('error', 'Lỗi kết nối server')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Farms 2 Tables</CardTitle>
          <CardDescription>Đăng nhập vào Admin Panel</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="username">Tên đăng nhập</Label>
              <Input
                id="username"
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                placeholder="admin"
                required
              />
            </div>
            <div>
              <Label htmlFor="password">Mật khẩu</Label>
              <Input
                id="password"
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                placeholder="••••••••"
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

// Logout Button Component
function LogoutButton({ onLogout }) {
  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      })
      onLogout()
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return (
    <Button variant="outline" size="sm" onClick={handleLogout}>
      <LogOut className="w-4 h-4 mr-2" />
      Đăng xuất
    </Button>
  )
}

// Dashboard Component
function Dashboard({ content }) {
  const stats = [
    { label: 'Tổng số gói', value: Object.values(content.packages || {}).flat().length, icon: Package },
    { label: 'Đánh giá khách hàng', value: (content.testimonials || []).length, icon: MessageSquare },
    { label: 'Thống kê hiển thị', value: (content.stats || []).length, icon: BarChart3 },
    { label: 'Tính năng', value: (content.features || []).length, icon: Settings }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h2>
        <p className="text-gray-600">Tổng quan về nội dung landing page</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <stat.icon className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Trạng thái hệ thống</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span>Landing Page</span>
              <Badge variant="default" className="bg-green-100 text-green-800">Hoạt động</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>API Backend</span>
              <Badge variant="default" className="bg-green-100 text-green-800">Hoạt động</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Admin Panel</span>
              <Badge variant="default" className="bg-green-100 text-green-800">Hoạt động</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Hero Editor Component
function HeroEditor({ content, setContent, showMessage }) {
  const [hero, setHero] = useState(content.hero || {})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setHero(content.hero || {})
  }, [content.hero])

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch(`${API_BASE}/content/hero`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(hero)
      })

      if (response.ok) {
        setContent(prev => ({ ...prev, hero }))
        showMessage('success', 'Hero section đã được cập nhật!')
      } else {
        showMessage('error', 'Lỗi khi cập nhật hero section')
      }
    } catch (error) {
      showMessage('error', 'Lỗi kết nối server')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Hero Section</h2>
          <p className="text-gray-600">Chỉnh sửa phần đầu trang landing page</p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
        </Button>
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          <div>
            <Label htmlFor="hero-title">Tiêu đề chính</Label>
            <Input
              id="hero-title"
              value={hero.title || ''}
              onChange={(e) => setHero({...hero, title: e.target.value})}
              placeholder="Kết Nối Trực Tiếp Với Nông Sản Sạch"
            />
          </div>
          
          <div>
            <Label htmlFor="hero-subtitle">Mô tả phụ</Label>
            <Textarea
              id="hero-subtitle"
              value={hero.subtitle || ''}
              onChange={(e) => setHero({...hero, subtitle: e.target.value})}
              placeholder="Farms 2 Tables - Nền tảng ecommerce thông minh..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="primary-button">Button chính</Label>
              <Input
                id="primary-button"
                value={hero.primaryButton || ''}
                onChange={(e) => setHero({...hero, primaryButton: e.target.value})}
                placeholder="Khám phá ngay"
              />
            </div>
            <div>
              <Label htmlFor="secondary-button">Button phụ</Label>
              <Input
                id="secondary-button"
                value={hero.secondaryButton || ''}
                onChange={(e) => setHero({...hero, secondaryButton: e.target.value})}
                placeholder="Xem demo"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Packages Editor Component
function PackagesEditor({ content, setContent, showMessage }) {
  const [packages, setPackages] = useState(content.packages || { consumer: [], farmer: [] })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setPackages(content.packages || { consumer: [], farmer: [] })
  }, [content.packages])

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch(`${API_BASE}/content/packages`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(packages)
      })

      if (response.ok) {
        setContent(prev => ({ ...prev, packages }))
        showMessage('success', 'Gói đăng ký đã được cập nhật!')
      } else {
        showMessage('error', 'Lỗi khi cập nhật gói đăng ký')
      }
    } catch (error) {
      showMessage('error', 'Lỗi kết nối server')
    } finally {
      setSaving(false)
    }
  }

  const updatePackage = (category, index, field, value) => {
    const newPackages = { ...packages }
    newPackages[category][index][field] = value
    setPackages(newPackages)
  }

  const updatePackageFeatures = (category, index, features) => {
    const newPackages = { ...packages }
    newPackages[category][index].features = features.split('\n').filter(f => f.trim())
    setPackages(newPackages)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gói Đăng Ký</h2>
          <p className="text-gray-600">Quản lý các gói đăng ký crowdfunding</p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
        </Button>
      </div>

      <Tabs defaultValue="consumer">
        <TabsList>
          <TabsTrigger value="consumer">Người Tiêu Dùng</TabsTrigger>
          <TabsTrigger value="farmer">Nông Dân</TabsTrigger>
        </TabsList>

        <TabsContent value="consumer" className="space-y-4">
          {(packages.consumer || []).map((pkg, index) => (
            <Card key={pkg.id}>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>Tên gói</Label>
                    <Input
                      value={pkg.name}
                      onChange={(e) => updatePackage('consumer', index, 'name', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Giá</Label>
                    <Input
                      value={pkg.price}
                      onChange={(e) => updatePackage('consumer', index, 'price', e.target.value)}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={pkg.popular}
                      onChange={(e) => updatePackage('consumer', index, 'popular', e.target.checked)}
                    />
                    <Label>Phổ biến nhất</Label>
                  </div>
                </div>
                <div>
                  <Label>Mô tả</Label>
                  <Input
                    value={pkg.description}
                    onChange={(e) => updatePackage('consumer', index, 'description', e.target.value)}
                  />
                </div>
                <div>
                  <Label>Tính năng (mỗi dòng một tính năng)</Label>
                  <Textarea
                    value={(pkg.features || []).join('\n')}
                    onChange={(e) => updatePackageFeatures('consumer', index, e.target.value)}
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="farmer" className="space-y-4">
          {(packages.farmer || []).map((pkg, index) => (
            <Card key={pkg.id}>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>Tên gói</Label>
                    <Input
                      value={pkg.name}
                      onChange={(e) => updatePackage('farmer', index, 'name', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Giá</Label>
                    <Input
                      value={pkg.price}
                      onChange={(e) => updatePackage('farmer', index, 'price', e.target.value)}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={pkg.popular}
                      onChange={(e) => updatePackage('farmer', index, 'popular', e.target.checked)}
                    />
                    <Label>Phổ biến nhất</Label>
                  </div>
                </div>
                <div>
                  <Label>Mô tả</Label>
                  <Input
                    value={pkg.description}
                    onChange={(e) => updatePackage('farmer', index, 'description', e.target.value)}
                  />
                </div>
                <div>
                  <Label>Tính năng (mỗi dòng một tính năng)</Label>
                  <Textarea
                    value={(pkg.features || []).join('\n')}
                    onChange={(e) => updatePackageFeatures('farmer', index, e.target.value)}
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Testimonials Editor Component
function TestimonialsEditor({ content, setContent, showMessage }) {
  const [testimonials, setTestimonials] = useState(content.testimonials || [])
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setTestimonials(content.testimonials || [])
  }, [content.testimonials])

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch(`${API_BASE}/content/testimonials`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(testimonials)
      })

      if (response.ok) {
        setContent(prev => ({ ...prev, testimonials }))
        showMessage('success', 'Đánh giá khách hàng đã được cập nhật!')
      } else {
        showMessage('error', 'Lỗi khi cập nhật đánh giá')
      }
    } catch (error) {
      showMessage('error', 'Lỗi kết nối server')
    } finally {
      setSaving(false)
    }
  }

  const updateTestimonial = (index, field, value) => {
    const newTestimonials = [...testimonials]
    newTestimonials[index][field] = value
    setTestimonials(newTestimonials)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Đánh Giá Khách Hàng</h2>
          <p className="text-gray-600">Quản lý testimonials từ khách hàng</p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
        </Button>
      </div>

      <div className="space-y-4">
        {testimonials.map((testimonial, index) => (
          <Card key={testimonial.id}>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Tên khách hàng</Label>
                  <Input
                    value={testimonial.name}
                    onChange={(e) => updateTestimonial(index, 'name', e.target.value)}
                  />
                </div>
                <div>
                  <Label>Vị trí/Công ty</Label>
                  <Input
                    value={testimonial.position}
                    onChange={(e) => updateTestimonial(index, 'position', e.target.value)}
                  />
                </div>
              </div>
              <div>
                <Label>Nội dung đánh giá</Label>
                <Textarea
                  value={testimonial.content}
                  onChange={(e) => updateTestimonial(index, 'content', e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// Stats Editor Component
function StatsEditor({ content, setContent, showMessage }) {
  const [stats, setStats] = useState(content.stats || [])
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setStats(content.stats || [])
  }, [content.stats])

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch(`${API_BASE}/content/stats`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(stats)
      })

      if (response.ok) {
        setContent(prev => ({ ...prev, stats }))
        showMessage('success', 'Thống kê đã được cập nhật!')
      } else {
        showMessage('error', 'Lỗi khi cập nhật thống kê')
      }
    } catch (error) {
      showMessage('error', 'Lỗi kết nối server')
    } finally {
      setSaving(false)
    }
  }

  const updateStat = (index, field, value) => {
    const newStats = [...stats]
    newStats[index][field] = value
    setStats(newStats)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Thống Kê</h2>
          <p className="text-gray-600">Quản lý các số liệu thống kê hiển thị</p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <Card key={stat.id}>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label>Số liệu</Label>
                <Input
                  value={stat.number}
                  onChange={(e) => updateStat(index, 'number', e.target.value)}
                  placeholder="500+"
                />
              </div>
              <div>
                <Label>Mô tả</Label>
                <Input
                  value={stat.label}
                  onChange={(e) => updateStat(index, 'label', e.target.value)}
                  placeholder="Nông trại đối tác"
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// Contact Editor Component
function ContactEditor({ content, setContent, showMessage }) {
  const [contact, setContact] = useState(content.contact || {})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setContact(content.contact || {})
  }, [content.contact])

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch(`${API_BASE}/content/contact`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(contact)
      })

      if (response.ok) {
        setContent(prev => ({ ...prev, contact }))
        showMessage('success', 'Thông tin liên hệ đã được cập nhật!')
      } else {
        showMessage('error', 'Lỗi khi cập nhật thông tin liên hệ')
      }
    } catch (error) {
      showMessage('error', 'Lỗi kết nối server')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Thông Tin Liên Hệ</h2>
          <p className="text-gray-600">Cập nhật thông tin liên hệ công ty</p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
        </Button>
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          <div>
            <Label htmlFor="contact-email">Email</Label>
            <Input
              id="contact-email"
              value={contact.email || ''}
              onChange={(e) => setContact({...contact, email: e.target.value})}
              placeholder="info@farms2tables.vn"
            />
          </div>
          
          <div>
            <Label htmlFor="contact-hotline">Hotline</Label>
            <Input
              id="contact-hotline"
              value={contact.hotline || ''}
              onChange={(e) => setContact({...contact, hotline: e.target.value})}
              placeholder="1900 1234"
            />
          </div>

          <div>
            <Label htmlFor="contact-address">Địa chỉ</Label>
            <Textarea
              id="contact-address"
              value={contact.address || ''}
              onChange={(e) => setContact({...contact, address: e.target.value})}
              placeholder="123 Đường ABC, Quận 1, TP.HCM"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Payment Settings Editor Component
function PaymentSettingsEditor({ paymentSettings, setPaymentSettings, showMessage, loadPaymentSettings, savePaymentSettings }) {
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    loadPaymentSettings()
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      await savePaymentSettings()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Cài Đặt Thanh Toán</h2>
          <p className="text-gray-600">Quản lý thông tin tài khoản nhận thanh toán</p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bank Account Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Tài Khoản Ngân Hàng</CardTitle>
            <CardDescription>Thông tin tài khoản ngân hàng nhận chuyển khoản</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="bank-name">Tên ngân hàng</Label>
              <Input
                id="bank-name"
                value={paymentSettings.bank_account?.bank_name || ''}
                onChange={(e) => setPaymentSettings({
                  ...paymentSettings,
                  bank_account: { ...paymentSettings.bank_account, bank_name: e.target.value }
                })}
                placeholder="Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank)"
              />
            </div>
            
            <div>
              <Label htmlFor="account-number">Số tài khoản</Label>
              <Input
                id="account-number"
                value={paymentSettings.bank_account?.account_number || ''}
                onChange={(e) => setPaymentSettings({
                  ...paymentSettings,
                  bank_account: { ...paymentSettings.bank_account, account_number: e.target.value }
                })}
                placeholder="1234567890"
              />
            </div>

            <div>
              <Label htmlFor="account-holder">Chủ tài khoản</Label>
              <Input
                id="account-holder"
                value={paymentSettings.bank_account?.account_holder || ''}
                onChange={(e) => setPaymentSettings({
                  ...paymentSettings,
                  bank_account: { ...paymentSettings.bank_account, account_holder: e.target.value }
                })}
                placeholder="CONG TY TNHH FARMS 2 TABLES"
              />
            </div>

            <div>
              <Label htmlFor="branch">Chi nhánh</Label>
              <Input
                id="branch"
                value={paymentSettings.bank_account?.branch || ''}
                onChange={(e) => setPaymentSettings({
                  ...paymentSettings,
                  bank_account: { ...paymentSettings.bank_account, branch: e.target.value }
                })}
                placeholder="Chi nhánh TP. Hồ Chí Minh"
              />
            </div>
          </CardContent>
        </Card>

        {/* Mobile Payment Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Ví Điện Tử</CardTitle>
            <CardDescription>Thông tin ví điện tử MoMo và ZaloPay</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>MoMo</Label>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  value={paymentSettings.momo?.phone || ''}
                  onChange={(e) => setPaymentSettings({
                    ...paymentSettings,
                    momo: { ...paymentSettings.momo, phone: e.target.value }
                  })}
                  placeholder="Số điện thoại"
                />
                <Input
                  value={paymentSettings.momo?.name || ''}
                  onChange={(e) => setPaymentSettings({
                    ...paymentSettings,
                    momo: { ...paymentSettings.momo, name: e.target.value }
                  })}
                  placeholder="Tên tài khoản"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>ZaloPay</Label>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  value={paymentSettings.zalopay?.phone || ''}
                  onChange={(e) => setPaymentSettings({
                    ...paymentSettings,
                    zalopay: { ...paymentSettings.zalopay, phone: e.target.value }
                  })}
                  placeholder="Số điện thoại"
                />
                <Input
                  value={paymentSettings.zalopay?.name || ''}
                  onChange={(e) => setPaymentSettings({
                    ...paymentSettings,
                    zalopay: { ...paymentSettings.zalopay, name: e.target.value }
                  })}
                  placeholder="Tên tài khoản"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* QR Code Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Cài Đặt QR Code</CardTitle>
            <CardDescription>Cấu hình QR code thanh toán tự động</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="bank-code">Mã ngân hàng (Bank Code)</Label>
              <Input
                id="bank-code"
                value={paymentSettings.qr_settings?.bank_code || ''}
                onChange={(e) => setPaymentSettings({
                  ...paymentSettings,
                  qr_settings: { ...paymentSettings.qr_settings, bank_code: e.target.value }
                })}
                placeholder="970436"
              />
            </div>

            <div>
              <Label htmlFor="qr-template">QR Template URL</Label>
              <Textarea
                id="qr-template"
                value={paymentSettings.qr_settings?.bank_qr_template || ''}
                onChange={(e) => setPaymentSettings({
                  ...paymentSettings,
                  qr_settings: { ...paymentSettings.qr_settings, bank_qr_template: e.target.value }
                })}
                placeholder="https://img.vietqr.io/image/{bank_code}-{account_number}-{template}.jpg?amount={amount}&addInfo={content}&accountName={account_holder}"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Payment Content Template */}
        <Card>
          <CardHeader>
            <CardTitle>Nội Dung Chuyển Khoản</CardTitle>
            <CardDescription>Template cho nội dung chuyển khoản</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="payment-template">Template</Label>
              <Input
                id="payment-template"
                value={paymentSettings.payment_content_template || ''}
                onChange={(e) => setPaymentSettings({
                  ...paymentSettings,
                  payment_content_template: e.target.value
                })}
                placeholder="Ung ho nen tang F2T goi {package_name} {phone}"
              />
              <p className="text-sm text-gray-500 mt-1">
                Sử dụng {'{package_name}'} và {'{phone}'} để thay thế tự động
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Submissions Viewer Component
function SubmissionsViewer({ showMessage }) {
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedSubmission, setSelectedSubmission] = useState(null)
  const [activeTab, setActiveTab] = useState('all')

  useEffect(() => {
    loadSubmissions()
  }, [])

  const loadSubmissions = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE}/submissions`, {
        credentials: 'include'
      })
      if (response.ok) {
        const data = await response.json()
        setSubmissions(data)
      } else {
        showMessage('error', 'Không thể tải danh sách đăng ký')
      }
    } catch (error) {
      console.error('Failed to load submissions:', error)
      showMessage('error', 'Lỗi khi tải danh sách đăng ký')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('vi-VN')
  }

  const formatPackage = (packageName) => {
    return packageName.replace('Gói ', '').replace(' - Người tiêu dùng', '').replace(' - Nông dân', '')
  }

  const exportToExcel = () => {
    try {
      // Tách dữ liệu theo loại người dùng
      const consumers = submissions.filter(s => s.userType === 'consumer')
      const farmers = submissions.filter(s => s.userType === 'farmer')
      const others = submissions.filter(s => !['consumer', 'farmer'].includes(s.userType))
      
      // Tạo CSV content cho người tiêu dùng
      const consumerHeaders = ['Họ tên', 'Email', 'Số điện thoại', 'Tỉnh/Thành phố', 'Gói đăng ký', 'Sở thích', 'Tin nhắn', 'Ngày đăng ký']
      const consumerRows = consumers.map(s => [
        s.name || '',
        s.email || '',
        s.phone || '',
        s.city || '',
        formatPackage(s.package || ''),
        (s.interests || []).join(', '),
        s.message || '',
        formatDate(s.timestamp)
      ])
      
      // Tạo CSV content cho nông dân
      const farmerHeaders = ['Họ tên', 'Email', 'Số điện thoại', 'Tỉnh/Thành phố', 'Gói đăng ký', 'Sở thích', 'Tin nhắn', 'Ngày đăng ký']
      const farmerRows = farmers.map(s => [
        s.name || '',
        s.email || '',
        s.phone || '',
        s.city || '',
        formatPackage(s.package || ''),
        (s.interests || []).join(', '),
        s.message || '',
        formatDate(s.timestamp)
      ])
      
      // Tạo CSV content
      const createCSV = (headers, rows) => {
        const csvContent = [
          headers.join(','),
          ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
        ].join('\n')
        return csvContent
      }
      
      // Tạo file với 2 phần
      const consumerCSV = createCSV(consumerHeaders, consumerRows)
      const farmerCSV = createCSV(farmerHeaders, farmerRows)
      
      // Tạo file tổng hợp
      const fullContent = `NGƯỜI TIÊU DÙNG (${consumers.length} người)\n${consumerCSV}\n\n\nNÔNG DÂN (${farmers.length} người)\n${farmerCSV}`
      
      // Download file
      const blob = new Blob([fullContent], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      const url = URL.createObjectURL(blob)
      link.setAttribute('href', url)
      link.setAttribute('download', `danh-sach-dang-ky-${new Date().toISOString().split('T')[0]}.csv`)
      link.style.visibility = 'hidden'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      showMessage('success', `Đã xuất file Excel thành công! (${consumers.length} người tiêu dùng, ${farmers.length} nông dân)`)
    } catch (error) {
      console.error('Export error:', error)
      showMessage('error', 'Lỗi khi xuất file Excel')
    }
  }

  // Filter submissions by tab
  const getFilteredSubmissions = () => {
    switch (activeTab) {
      case 'consumer':
        return submissions.filter(s => s.userType === 'consumer')
      case 'farmer':
        return submissions.filter(s => s.userType === 'farmer')
      case 'investor':
        return submissions.filter(s => s.userType === 'investor')
      default:
        return submissions
    }
  }

  // Get tab counts
  const getTabCounts = () => {
    return {
      all: submissions.length,
      consumer: submissions.filter(s => s.userType === 'consumer').length,
      farmer: submissions.filter(s => s.userType === 'farmer').length,
      investor: submissions.filter(s => s.userType === 'investor').length
    }
  }

  // Handle delete submission
  const handleDeleteSubmission = async (submissionId) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa đăng ký này không? Hành động này không thể hoàn tác.')) {
      return
    }

    try {
      const response = await fetch(`${API_BASE}/submissions/${submissionId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      })

      if (response.ok) {
        // Remove from local state
        setSubmissions(prev => prev.filter(s => s.id !== submissionId))
        showMessage('success', 'Đã xóa đăng ký thành công')
        
        // Close modal if this submission is being viewed
        if (selectedSubmission && selectedSubmission.id === submissionId) {
          setSelectedSubmission(null)
        }
      } else {
        const error = await response.json()
        showMessage('error', error.error || 'Lỗi khi xóa đăng ký')
      }
    } catch (error) {
      console.error('Delete error:', error)
      showMessage('error', 'Không thể kết nối đến server')
    }
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    
    if (changePassword.newPassword !== changePassword.confirmPassword) {
      showMessage('error', 'Mật khẩu mới và xác nhận mật khẩu không khớp')
      return
    }

    if (changePassword.newPassword.length < 6) {
      showMessage('error', 'Mật khẩu mới phải có ít nhất 6 ký tự')
      return
    }

    try {
      const response = await fetch(`${API_BASE}/auth/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        },
        body: JSON.stringify({
          currentPassword: changePassword.currentPassword,
          newPassword: changePassword.newPassword
        })
      })

      if (response.ok) {
        showMessage('success', 'Đổi mật khẩu thành công')
        setChangePassword({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        })
      } else {
        const error = await response.json()
        showMessage('error', error.error || 'Lỗi khi đổi mật khẩu')
      }
    } catch (error) {
      console.error('Change password error:', error)
      showMessage('error', 'Không thể kết nối đến server')
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-gray-500">Đang tải danh sách đăng ký...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Danh Sách Đăng Ký</h2>
          <p className="text-gray-600">Tổng số đăng ký: {submissions.length}</p>
        </div>
        {submissions.length > 0 && (
          <Button
            onClick={exportToExcel}
            className="bg-green-600 hover:bg-green-700"
          >
            <Download className="w-4 h-4 mr-2" />
            Xuất Excel
          </Button>
        )}
      </div>

      {/* Tabs */}
      {submissions.length > 0 && (
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { key: 'all', label: 'Tất cả', count: getTabCounts().all },
              { key: 'consumer', label: 'Người tiêu dùng', count: getTabCounts().consumer },
              { key: 'farmer', label: 'Nông dân', count: getTabCounts().farmer },
              { key: 'investor', label: 'Nhà đầu tư', count: getTabCounts().investor }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.key
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </nav>
        </div>
      )}

      {submissions.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Chưa có đăng ký nào</p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Thông tin cơ bản
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Loại & Gói
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Ngày đăng ký
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Thao tác
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {getFilteredSubmissions().map((submission) => (
                    <tr key={submission.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{submission.name}</div>
                          <div className="text-sm text-gray-500">{submission.email}</div>
                          <div className="text-sm text-gray-500">{submission.phone}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="space-y-1">
                          <Badge variant="outline" className="text-xs">
                            {submission.userType === 'consumer' ? 'Người tiêu dùng' : 
                             submission.userType === 'farmer' ? 'Nông dân' :
                             submission.userType === 'investor' ? 'Nhà đầu tư' : 'Khác'}
                          </Badge>
                          <div className="text-sm text-gray-600">{formatPackage(submission.package)}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(submission.timestamp)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedSubmission(submission)}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Chi tiết
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(`https://e5h6i7cd9vyx.manus.space/payment/${submission.id}`, '_blank')}
                        >
                          <CreditCard className="w-4 h-4 mr-1" />
                          Thanh toán
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteSubmission(submission.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Xóa
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Modal chi tiết */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Chi tiết đăng ký</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedSubmission(null)}
                >
                  ✕
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500">Họ tên</Label>
                  <p className="font-semibold">{selectedSubmission.name}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Email</Label>
                  <p>{selectedSubmission.email}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Số điện thoại</Label>
                  <p>{selectedSubmission.phone}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Tỉnh/Thành phố</Label>
                  <p>{selectedSubmission.city || 'Không có'}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Loại người dùng</Label>
                  <Badge variant="outline">
                    {selectedSubmission.userType === 'consumer' ? 'Người tiêu dùng' : 
                     selectedSubmission.userType === 'farmer' ? 'Nông dân' :
                     selectedSubmission.userType === 'investor' ? 'Nhà đầu tư' : 'Khác'}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Gói đăng ký</Label>
                  <Badge variant="default" className="bg-green-100 text-green-800">
                    {formatPackage(selectedSubmission.package)}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Thời gian đăng ký</Label>
                  <p className="text-sm">{formatDate(selectedSubmission.timestamp)}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">ID</Label>
                  <p className="text-sm font-mono">#{selectedSubmission.id}</p>
                </div>
              </div>
              
              {selectedSubmission.interests && selectedSubmission.interests.length > 0 && (
                <div className="mt-4">
                  <Label className="text-sm font-medium text-gray-500">Quan tâm đến</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedSubmission.interests.map((interest, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {selectedSubmission.message && (
                <div className="mt-4">
                  <Label className="text-sm font-medium text-gray-500">Tin nhắn</Label>
                  <p className="text-sm bg-gray-50 p-3 rounded-md mt-1">{selectedSubmission.message}</p>
                </div>
              )}

              <div className="mt-4 flex items-center space-x-4">
                {selectedSubmission.newsletter && (
                  <Badge variant="outline" className="text-xs">
                    <Mail className="w-3 h-3 mr-1" />
                    Nhận newsletter
                  </Badge>
                )}
                {selectedSubmission.terms && (
                  <Badge variant="outline" className="text-xs">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Đồng ý điều khoản
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Settings Panel Component
function SettingsPanel({ changePassword, setChangePassword, handleChangePassword, showMessage }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Cài Đặt Hệ Thống</h2>
        <p className="text-gray-600">Quản lý cài đặt bảo mật và hệ thống</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Settings className="w-5 h-5 mr-2" />
            Đổi Mật Khẩu Admin
          </CardTitle>
          <CardDescription>
            Thay đổi mật khẩu đăng nhập admin để bảo mật tài khoản
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <Label htmlFor="currentPassword">Mật khẩu hiện tại *</Label>
              <Input
                id="currentPassword"
                type="password"
                value={changePassword.currentPassword}
                onChange={(e) => setChangePassword(prev => ({
                  ...prev,
                  currentPassword: e.target.value
                }))}
                placeholder="Nhập mật khẩu hiện tại"
                required
              />
            </div>

            <div>
              <Label htmlFor="newPassword">Mật khẩu mới *</Label>
              <Input
                id="newPassword"
                type="password"
                value={changePassword.newPassword}
                onChange={(e) => setChangePassword(prev => ({
                  ...prev,
                  newPassword: e.target.value
                }))}
                placeholder="Nhập mật khẩu mới (ít nhất 6 ký tự)"
                required
                minLength={6}
              />
            </div>

            <div>
              <Label htmlFor="confirmPassword">Xác nhận mật khẩu mới *</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={changePassword.confirmPassword}
                onChange={(e) => setChangePassword(prev => ({
                  ...prev,
                  confirmPassword: e.target.value
                }))}
                placeholder="Nhập lại mật khẩu mới"
                required
                minLength={6}
              />
            </div>

            <Button 
              type="submit" 
              className="bg-blue-600 hover:bg-blue-700"
              disabled={!changePassword.currentPassword || !changePassword.newPassword || !changePassword.confirmPassword}
            >
              <Save className="w-4 h-4 mr-2" />
              Đổi Mật Khẩu
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default App

