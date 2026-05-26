import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getOrders, createOrder, createPaymentIntent, getAllOrders, updateOrderStatus } from '../api/orders.api'

export const useOrders = () =>
  useQuery({ queryKey: ['orders'], queryFn: getOrders })

export const useAllOrders = () =>
  useQuery({ queryKey: ['all-orders'], queryFn: getAllOrders })

export const useCreateOrder = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: createOrder, onSuccess: () => qc.invalidateQueries({ queryKey: ['orders'] }) })
}

export const useUpdateOrderStatus = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: ({ id, status }) => updateOrderStatus(id, status), onSuccess: () => qc.invalidateQueries({ queryKey: ['all-orders'] }) })
}

export const useCreatePaymentIntent = () =>
  useMutation({ mutationFn: createPaymentIntent })
