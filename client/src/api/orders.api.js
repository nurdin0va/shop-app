import api from './axios'
export const getOrders = () => api.get('/orders').then(r => r.data)
export const createOrder = (data) => api.post('/orders', data).then(r => r.data)
export const createPaymentIntent = (amount) => api.post('/orders/create-payment-intent', { amount }).then(r => r.data)
export const getAllOrders = () => api.get('/orders/all').then(r => r.data)
export const updateOrderStatus = (id, status) => api.put(`/orders/${id}/status`, { status }).then(r => r.data)
