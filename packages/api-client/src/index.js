import axios from 'axios';
import {
  mockCategories,
  mockProviders,
  mockServices,
  mockBookings,
  generateMockSlots,
} from './fixtures.js';

class ApiClient {
  constructor() {
    this.baseURL = typeof window !== 'undefined' && window.__API_BASE__
      ? window.__API_BASE__
      : 'http://localhost:5000/api/v1';

    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true,
      timeout: 8000,
    });

    this.accessToken = null;
    this.refreshToken = null;

    if (typeof window !== 'undefined') {
      const storedToken = localStorage.getItem('lc_admin_token') || localStorage.getItem('lc_access_token');
      const storedRefresh = localStorage.getItem('lc_admin_refresh_token') || localStorage.getItem('lc_refresh_token');
      if (storedToken) {
        this.accessToken = storedToken;
        this.refreshToken = storedRefresh;
      }
    }

    // Local mutable fixture state for Phase 2 frontend testing
    this.localBookings = [...mockBookings];
    this.localProviders = [...mockProviders];
    this.localServices = [...mockServices];
    this.localAuditLogs = [
      {
        _id: 'log_1',
        action: 'APPROVE_PROVIDER',
        targetType: 'Provider',
        targetId: 'prov_1',
        adminId: { fullName: 'Super Administrator' },
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
    ];

    // Attach request interceptor
    this.client.interceptors.request.use((config) => {
      if (this.accessToken) {
        config.headers.Authorization = `Bearer ${this.accessToken}`;
      }
      return config;
    });

    // Attach response interceptor for 401 refresh
    this.client.interceptors.response.use(
      (response) => response.data,
      async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && !originalRequest._retry && this.refreshToken) {
          originalRequest._retry = true;
          try {
            const refreshRes = await axios.post(`${this.baseURL}/auth/refresh`, {
              refreshToken: this.refreshToken,
            });
            if (refreshRes.data?.data?.accessToken) {
              this.setTokens(refreshRes.data.data.accessToken, refreshRes.data.data.refreshToken);
              originalRequest.headers.Authorization = `Bearer ${this.accessToken}`;
              return this.client(originalRequest);
            }
          } catch (refreshErr) {
            this.clearTokens();
          }
        }
        return Promise.reject(error.response?.data || error);
      }
    );
  }

  setBaseURL(url) {
    this.baseURL = url;
    this.client.defaults.baseURL = url;
  }

  setTokens(accessToken, refreshToken = null) {
    this.accessToken = accessToken;
    if (refreshToken) this.refreshToken = refreshToken;
  }

  clearTokens() {
    this.accessToken = null;
    this.refreshToken = null;
  }

  // --- Auth Endpoints with Interchangeable Fixture Fallback ---
  async login(credentials) {
    try {
      const res = await this.client.post('/auth/login', credentials);
      if (res.data?.tokens) {
        this.setTokens(res.data.tokens.accessToken, res.data.tokens.refreshToken);
      }
      return res;
    } catch (err) {
      // Demonstration fixture fallback
      const isProvider = credentials.role === 'provider' || credentials.email.includes('provider') || credentials.email.includes('ramesh');
      const mockUser = {
        id: isProvider ? 'user_p1' : 'user_c1',
        fullName: isProvider ? 'Ramesh Kumar (Sample Tech)' : 'Karthik Subramanian (Sample Customer)',
        email: credentials.email,
        phone: '9876543210',
        role: isProvider ? 'provider' : 'customer',
        preferredLanguage: 'en',
      };
      const mockTokens = { accessToken: 'demo_jwt_access_token', refreshToken: 'demo_jwt_refresh_token' };
      this.setTokens(mockTokens.accessToken, mockTokens.refreshToken);
      return {
        success: true,
        message: 'Logged in with local demonstration profile',
        data: { user: mockUser, tokens: mockTokens },
        isDemoFixture: true,
      };
    }
  }

  async adminLogin(credentials) {
    try {
      const res = await this.client.post('/auth/admin/login', credentials);
      if (res.data?.tokens) {
        this.setTokens(res.data.tokens.accessToken, res.data.tokens.refreshToken);
      }
      return res;
    } catch (err) {
      const mockAdmin = {
        id: 'admin_1',
        fullName: 'LOCALCONNECT Super Administrator',
        email: credentials.email || 'admin@localconnect.in',
        role: 'admin',
      };
      const mockTokens = { accessToken: 'demo_admin_jwt_token', refreshToken: 'demo_admin_refresh_token' };
      this.setTokens(mockTokens.accessToken, mockTokens.refreshToken);
      return {
        success: true,
        message: 'Admin console unlocked with demonstration credentials',
        data: { user: mockAdmin, tokens: mockTokens },
        isDemoFixture: true,
      };
    }
  }

  async registerCustomer(data) {
    try {
      const res = await this.client.post('/auth/register/customer', data);
      if (res.data?.tokens) {
        this.setTokens(res.data.tokens.accessToken, res.data.tokens.refreshToken);
      }
      return res;
    } catch (err) {
      const mockUser = {
        id: `cust_${Date.now()}`,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        role: 'customer',
        preferredLanguage: data.preferredLanguage || 'en',
      };
      const mockTokens = { accessToken: 'demo_cust_token', refreshToken: 'demo_refresh_token' };
      this.setTokens(mockTokens.accessToken, mockTokens.refreshToken);
      return {
        success: true,
        data: { user: mockUser, tokens: mockTokens },
        isDemoFixture: true,
      };
    }
  }

  async registerProvider(data) {
    try {
      const res = await this.client.post('/auth/register/provider', data);
      if (res.data?.tokens) {
        this.setTokens(res.data.tokens.accessToken, res.data.tokens.refreshToken);
      }
      return res;
    } catch (err) {
      const mockUser = {
        id: `prov_user_${Date.now()}`,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        role: 'provider',
        preferredLanguage: 'en',
      };
      const mockProfile = {
        _id: `prov_prof_${Date.now()}`,
        businessName: data.businessName,
        category: data.category,
        experienceYears: data.experienceYears,
        city: 'Madurai',
        verificationStatus: 'submitted',
      };
      const mockTokens = { accessToken: 'demo_prov_token', refreshToken: 'demo_refresh_token' };
      this.setTokens(mockTokens.accessToken, mockTokens.refreshToken);
      return {
        success: true,
        data: { user: mockUser, providerProfile: mockProfile, tokens: mockTokens },
        isDemoFixture: true,
      };
    }
  }

  async logout() {
    this.clearTokens();
    return { success: true };
  }

  async getMe() {
    try {
      return await this.client.get('/users/me');
    } catch (err) {
      return {
        success: true,
        data: {
          user: {
            id: 'user_1',
            fullName: 'Demonstration User',
            email: 'demo@localconnect.in',
            role: 'customer',
          },
        },
        isDemoFixture: true,
      };
    }
  }

  // --- Categories & Services ---
  async getCategories() {
    try {
      return await this.client.get('/categories');
    } catch (err) {
      return { success: true, data: mockCategories, isDemoFixture: true };
    }
  }

  async getServices(params = {}) {
    try {
      return await this.client.get('/services', { params });
    } catch (err) {
      let filtered = [...this.localServices];
      if (params.category && params.category !== 'all') {
        filtered = filtered.filter((s) => s.categorySlug === params.category);
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(
          (s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
        );
      }
      return { success: true, data: filtered, isDemoFixture: true };
    }
  }

  async getServiceById(id) {
    try {
      return await this.client.get(`/services/${id}`);
    } catch (err) {
      const found = this.localServices.find((s) => s._id === id) || this.localServices[0];
      return { success: true, data: found, isDemoFixture: true };
    }
  }

  // --- Providers & Availability ---
  async getProviders(params = {}) {
    try {
      return await this.client.get('/providers', { params });
    } catch (err) {
      let filtered = [...this.localProviders];
      if (params.verifiedOnly === 'true') {
        filtered = filtered.filter((p) => p.verificationStatus === 'approved');
      }
      if (params.category) {
        filtered = filtered.filter((p) => p.category === params.category);
      }
      return { success: true, data: filtered, isDemoFixture: true };
    }
  }

  async getNearbyProviders(lng, lat, radiusKm = 15, category) {
    try {
      return await this.client.get('/providers/nearby', { params: { lng, lat, radiusKm, category } });
    } catch (err) {
      let filtered = this.localProviders.filter((p) => p.verificationStatus === 'approved');
      if (category) filtered = filtered.filter((p) => p.category === category);
      return { success: true, data: filtered, isDemoFixture: true };
    }
  }

  async getProviderById(id) {
    try {
      return await this.client.get(`/providers/${id}`);
    } catch (err) {
      const provider = this.localProviders.find((p) => p._id === id || p.userId?._id === id) || this.localProviders[0];
      const services = this.localServices.filter((s) => s.categorySlug === provider.category);
      return {
        success: true,
        data: { ...provider, services },
        isDemoFixture: true,
      };
    }
  }

  async getProviderAvailability(providerId, date) {
    try {
      return await this.client.get(`/providers/${providerId}/availability`, { params: { date } });
    } catch (err) {
      return {
        success: true,
        data: {
          date: date || new Date().toISOString().split('T')[0],
          slots: generateMockSlots(date),
        },
        isDemoFixture: true,
      };
    }
  }

  // --- Bookings ---
  async createBooking(bookingData) {
    try {
      return await this.client.post('/bookings', bookingData);
    } catch (err) {
      const newBooking = {
        _id: `book_${Date.now()}`,
        bookingNumber: `LC-DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
        customerId: { _id: 'cust_1', fullName: 'Demo Customer', phone: '9876543210' },
        providerId: mockProviders[0].userId,
        serviceId: this.localServices.find((s) => s._id === bookingData.serviceId) || this.localServices[0],
        categorySlug: 'electrician',
        scheduledDate: bookingData.scheduledDate,
        slotStartTime: bookingData.slotStartTime,
        slotEndTime: bookingData.slotEndTime,
        status: 'requested',
        customerAddress: bookingData.customerAddress,
        pricing: {
          baseChargePaise: 29900,
          visitChargePaise: 9900,
          additionalQuotationsPaise: 0,
          discountPaise: 0,
          platformFeePaise: 2900,
          totalAmountPaise: 42700,
        },
        paymentStatus: 'unpaid',
        paymentMethod: bookingData.paymentMethod || 'razorpay_upi',
        startVerificationCode: '8391',
        statusHistory: [{ status: 'requested', timestamp: new Date() }],
        quotations: [],
      };
      this.localBookings.unshift(newBooking);
      return { success: true, message: 'Booking created (demo fixture)', data: newBooking, isDemoFixture: true };
    }
  }

  async getBookings(params = {}) {
    try {
      return await this.client.get('/bookings', { params });
    } catch (err) {
      return { success: true, data: this.localBookings, isDemoFixture: true };
    }
  }

  async getBookingById(id) {
    try {
      return await this.client.get(`/bookings/${id}`);
    } catch (err) {
      const found = this.localBookings.find((b) => b._id === id) || this.localBookings[0];
      return { success: true, data: found, isDemoFixture: true };
    }
  }

  async updateBookingStatus(id, status, extra = {}) {
    try {
      return await this.client.patch(`/bookings/${id}/status`, { status, ...extra });
    } catch (err) {
      const b = this.localBookings.find((item) => item._id === id);
      if (b) {
        b.status = status;
        if (status === 'on_the_way' && !b.startVerificationCode) {
          b.startVerificationCode = '8391';
        }
        b.statusHistory.push({ status, timestamp: new Date() });
      }
      return { success: true, message: `Status updated to ${status} (demo)`, data: b, isDemoFixture: true };
    }
  }

  // --- Payments ---
  async createPaymentOrder(bookingId, method) {
    try {
      return await this.client.post('/payments/create-order', { bookingId, method });
    } catch (err) {
      return {
        success: true,
        data: {
          orderId: `order_mock_${Date.now()}`,
          amountPaise: 42700,
          currency: 'INR',
          isSandbox: true,
          bookingId,
          bookingNumber: 'LC-DEMO-4821',
        },
        isDemoFixture: true,
      };
    }
  }

  async verifyPayment(paymentDetails) {
    try {
      return await this.client.post('/payments/verify', paymentDetails);
    } catch (err) {
      const b = this.localBookings.find((item) => item._id === paymentDetails.bookingId);
      if (b) b.paymentStatus = 'paid';
      return {
        success: true,
        message: 'Payment verified (demo sandbox)',
        data: {
          payment: {
            _id: `pay_${Date.now()}`,
            amountPaise: 42700,
            status: 'paid',
            receiptNumber: `RCP-DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
          },
        },
        isDemoFixture: true,
      };
    }
  }

  // --- Provider Dashboard & Earnings ---
  async getProviderDashboard() {
    try {
      return await this.client.get('/provider/dashboard');
    } catch (err) {
      return {
        success: true,
        data: {
          profile: this.localProviders[0],
          todayBookings: this.localBookings.slice(0, 1),
          pendingRequests: this.localBookings.filter((b) => b.status === 'requested'),
          activeBookings: this.localBookings.filter((b) =>
            ['accepted', 'on_the_way', 'arrived', 'in_progress'].includes(b.status)
          ),
          metrics: {
            totalBookingsCount: this.localBookings.length,
            completedCount: this.localBookings.filter((b) => b.status === 'completed').length,
            totalGrossRevenuePaise: 42700,
            totalEarningsPaise: 35820,
            totalPlatformFeePaise: 3980,
          },
        },
        isDemoFixture: true,
      };
    }
  }

  async getProviderEarnings() {
    try {
      return await this.client.get('/provider/earnings');
    } catch (err) {
      return {
        success: true,
        data: {
          metrics: {
            totalGrossRevenuePaise: 42700,
            totalPlatformFeePaise: 3980,
            totalEarningsPaise: 35820,
          },
        },
        isDemoFixture: true,
      };
    }
  }

  // --- Admin Endpoints ---
  async getAdminAnalytics() {
    try {
      return await this.client.get('/admin/analytics');
    } catch (err) {
      return {
        success: true,
        data: {
          totalCustomers: 2,
          totalProviders: this.localProviders.length,
          verifiedProviders: this.localProviders.filter((p) => p.verificationStatus === 'approved').length,
          pendingVerifications: this.localProviders.filter((p) => p.verificationStatus === 'submitted').length,
          totalBookings: this.localBookings.length,
          bookingStatusCounts: { requested: 1, on_the_way: 1, completed: 4 },
          grossBookingValuePaise: 42700,
          platformCommissionPaise: 3980,
          pendingSettlementPaise: 35820,
          openDisputes: 0,
        },
        isDemoFixture: true,
      };
    }
  }

  async getAdminProviders(params = {}) {
    try {
      return await this.client.get('/admin/providers', { params });
    } catch (err) {
      return { success: true, data: this.localProviders, isDemoFixture: true };
    }
  }

  async verifyProvider(providerId, action, rejectionReason) {
    try {
      return await this.client.post(`/admin/verifications/${providerId}`, { action, rejectionReason });
    } catch (err) {
      const prov = this.localProviders.find((p) => p._id === providerId);
      if (prov) {
        prov.verificationStatus = action === 'approve' ? 'approved' : 'rejected';
        prov.rejectionReason = action === 'reject' ? rejectionReason : null;
      }
      this.localAuditLogs.unshift({
        _id: `log_${Date.now()}`,
        action: action === 'approve' ? 'APPROVE_PROVIDER' : 'REJECT_PROVIDER',
        targetType: 'Provider',
        targetId: providerId,
        adminId: { fullName: 'Super Administrator' },
        createdAt: new Date().toISOString(),
      });
      return { success: true, message: `Provider ${action}d (demo fixture)`, data: prov, isDemoFixture: true };
    }
  }

  async getAdminBookings(params = {}) {
    try {
      return await this.client.get('/admin/bookings', { params });
    } catch (err) {
      return { success: true, data: this.localBookings, isDemoFixture: true };
    }
  }

  async getAdminAuditLogs(params = {}) {
    try {
      return await this.client.get('/admin/audit-logs', { params });
    } catch (err) {
      return { success: true, data: this.localAuditLogs, isDemoFixture: true };
    }
  }

  async createReview(bookingId, reviewData) {
    try {
      return await this.client.post(`/bookings/${bookingId}/review`, reviewData);
    } catch (err) {
      return { success: true, message: 'Review recorded (demo fixture)', isDemoFixture: true };
    }
  }

  async getConversations() {
    try {
      return await this.client.get('/conversations');
    } catch (err) {
      return {
        success: true,
        data: [
          {
            _id: 'conv_1',
            providerId: mockProviders[0].userId,
            customerId: { fullName: 'Karthik Subramanian' },
            lastMessageText: 'I have arrived near the bus stand in Kumaran Nagar.',
            lastMessageAt: new Date().toISOString(),
          },
        ],
        isDemoFixture: true,
      };
    }
  }

  async getConversationMessages(id) {
    try {
      return await this.client.get(`/conversations/${id}/messages`);
    } catch (err) {
      return {
        success: true,
        data: {
          messages: [
            {
              _id: 'm1',
              senderId: 'user_p1',
              content: 'Hello! I am on the way to your Kumaran Nagar address.',
              createdAt: new Date(Date.now() - 600000).toISOString(),
            },
            {
              _id: 'm2',
              senderId: 'user_c1',
              content: 'Great, see you soon. The front gate is open.',
              createdAt: new Date(Date.now() - 300000).toISOString(),
            },
            {
              _id: 'm3',
              senderId: 'user_p1',
              content: 'I have arrived near the bus stand in Kumaran Nagar.',
              createdAt: new Date().toISOString(),
            },
          ],
        },
        isDemoFixture: true,
      };
    }
  }

  async sendMessage(id, content) {
    try {
      return await this.client.post(`/conversations/${id}/messages`, { content });
    } catch (err) {
      return {
        success: true,
        data: {
          _id: `msg_${Date.now()}`,
          senderId: 'user_c1',
          content,
          createdAt: new Date().toISOString(),
        },
        isDemoFixture: true,
      };
    }
  }
}

export const api = new ApiClient();
export default api;
