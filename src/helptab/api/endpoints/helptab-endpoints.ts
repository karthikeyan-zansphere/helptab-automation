export const HELPTAB_ENDPOINTS = {
  auth: {
    adminLogin: '/api/v1/auth/admin/login',
    customerRequestOtp: '/api/v1/auth/customer/otp/request',
    customerVerifyOtp: '/api/v1/auth/customer/otp/verify',
    technicianRequestOtp: '/api/v1/auth/technician/otp/request',
    technicianVerifyOtp: '/api/v1/auth/technician/otp/verify',
  },
  customers: {
    profile: '/api/v1/customers/me',
    addresses: '/api/v1/customers/addresses',
  },
  technicians: {
    base: '/api/v1/technicians',
    availability: '/api/v1/technicians/availability',
    status: '/api/v1/technicians/status',
    approve: (id: string) => `/api/v1/technicians/${id}/approve`,
  },
  serviceAreas: {
    base: '/api/v1/service-areas',
    checkPincode: '/api/v1/service-areas/check',
  },
  categories: {
    base: '/api/v1/categories',
  },
  services: {
    base: '/api/v1/services',
  },
  bookings: {
    base: '/api/v1/bookings',
    byId: (id: string) => `/api/v1/bookings/${id}`,
    startOtp: (id: string) => `/api/v1/bookings/${id}/otp/start`,
    completionOtp: (id: string) => `/api/v1/bookings/${id}/otp/completion`,
    collectionOtp: (id: string) => `/api/v1/bookings/${id}/otp/collection`,
  },
  assignments: {
    base: '/api/v1/assignments',
    accept: (id: string) => `/api/v1/assignments/${id}/accept`,
    reject: (id: string) => `/api/v1/assignments/${id}/reject`,
    override: (bookingId: string) => `/api/v1/assignments/${bookingId}/override`,
  },
  payments: {
    base: '/api/v1/payments',
    verify: '/api/v1/payments/verify',
  },
  additionalCharges: {
    base: '/api/v1/additional-charges',
    approve: (id: string) => `/api/v1/additional-charges/${id}/approve`,
    reject: (id: string) => `/api/v1/additional-charges/${id}/reject`,
  },
  notifications: {
    base: '/api/v1/notifications',
  },
  ratings: {
    base: '/api/v1/ratings',
  },
} as const;
