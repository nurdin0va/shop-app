import { useState } from 'react'
import { useProducts, useCreateProduct, useDeleteProduct, useUpdateProduct } from '../../hooks/useProducts'
import Spinner from '../../components/ui/Spinner'

const EMPTY_FORM = { title: '', description: '', price: '', category: '', stock: '', images: '' }

export default function AdminProductsPage() {
  const { data, isLoading } = useProducts({})
  const createProduct = useCreateProduct()
  const deleteProduct = useDeleteProduct()
  const updateProduct = useUpdateProduct()
  const [form, setForm] = useState(EMPTY_FORM)
  const [editId, setEditId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      images: form.images ? form.images.split(',').map(s => s.trim()) : [],
    }
    if (editId) {
      updateProduct.mutate({ id: editId, data: payload }, { onSuccess: () => { setForm(EMPTY_FORM); setEditId(null) } })
    } else {
      createProduct.mutate(payload, { onSuccess: () => setForm(EMPTY_FORM) })
    }
  }

  const startEdit = (p) => {
    setEditId(p._id)
    setForm({ title: p.title, description: p.description, price: p.price, category: p.category, stock: p.stock, images: p.images?.join(', ') || '' })
    window.scrollTo(0, 0)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Admin — Products</h1>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <h2 className="font-semibold mb-4">{editId ? 'Edit Product' : 'Add Product'}</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            {['title', 'description', 'price', 'category', 'stock'].map(field => (
              <input key={field} type={['price', 'stock'].includes(field) ? 'number' : 'text'}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                aria-label={field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field]} onChange={e => setForm(p => ({ ...p, [field]: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black" required />
            ))}
            <input type="text" placeholder="Image URLs (comma separated)"
              aria-label="Image URLs (comma separated)"
              value={form.images}
              onChange={e => setForm(p => ({ ...p, images: e.target.value }))}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black" />
            <div className="flex gap-2">
              <button type="submit" disabled={createProduct.isPending || updateProduct.isPending}
                className="flex-1 bg-black text-white py-2.5 rounded-lg text-sm font-medium hover:bg-gray-900 disabled:opacity-50">
                {editId ? 'Update' : 'Create'}
              </button>
              {editId && (
                <button type="button" onClick={() => { setForm(EMPTY_FORM); setEditId(null) }}
                  className="px-4 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">Cancel</button>
              )}
            </div>
          </form>
        </div>
        <div>
          {isLoading ? <Spinner /> : (
            <div className="space-y-3">
              {data?.products?.map(p => (
                <div key={p._id} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl p-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    {p.images?.[0]
                      ? <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                      : <div className="w-full h-full flex items-center justify-center text-gray-300">📦</div>
                    }
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{p.title}</p>
                    <p className="text-gray-400 text-xs">${p.price} · {p.stock} in stock</p>
                  </div>
                  <button onClick={() => startEdit(p)}
                    aria-label={`Edit ${p.title}`}
                    className="text-xs text-blue-500 hover:underline">Edit</button>
                  <button
                    onClick={() => { if (window.confirm('Delete this product?')) deleteProduct.mutate(p._id) }}
                    aria-label={`Delete ${p.title}`}
                    className="text-xs text-red-400 hover:underline">Del</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
