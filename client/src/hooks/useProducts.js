import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct } from '../api/products.api'

export const useProducts = (params) =>
  useQuery({ queryKey: ['products', params], queryFn: () => getProducts(params), staleTime: 60_000 })

export const useProduct = (id) =>
  useQuery({ queryKey: ['product', id], queryFn: () => getProduct(id), enabled: !!id })

export const useCreateProduct = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: createProduct, onSuccess: () => qc.invalidateQueries({ queryKey: ['products'] }) })
}

export const useUpdateProduct = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: ({ id, data }) => updateProduct(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: ['products'] }) })
}

export const useDeleteProduct = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: deleteProduct, onSuccess: () => qc.invalidateQueries({ queryKey: ['products'] }) })
}
