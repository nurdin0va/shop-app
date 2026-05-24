import { useCartStore } from '../cartStore'

describe('cartStore', () => {
  beforeEach(() => useCartStore.getState().clear())

  it('starts empty', () => {
    expect(useCartStore.getState().items).toEqual([])
    expect(useCartStore.getState().total()).toBe(0)
  })

  it('addItem adds product to cart', () => {
    useCartStore.getState().addItem({ _id: '1', title: 'Shoes', price: 50 })
    expect(useCartStore.getState().items).toHaveLength(1)
    expect(useCartStore.getState().items[0].qty).toBe(1)
  })

  it('addItem increments qty if already in cart', () => {
    useCartStore.getState().addItem({ _id: '1', title: 'Shoes', price: 50 })
    useCartStore.getState().addItem({ _id: '1', title: 'Shoes', price: 50 })
    expect(useCartStore.getState().items).toHaveLength(1)
    expect(useCartStore.getState().items[0].qty).toBe(2)
  })

  it('removeItem removes product', () => {
    useCartStore.getState().addItem({ _id: '1', title: 'Shoes', price: 50 })
    useCartStore.getState().removeItem('1')
    expect(useCartStore.getState().items).toHaveLength(0)
  })

  it('total calculates correctly', () => {
    useCartStore.getState().addItem({ _id: '1', title: 'Shoes', price: 50 })
    useCartStore.getState().addItem({ _id: '1', title: 'Shoes', price: 50 })
    useCartStore.getState().addItem({ _id: '2', title: 'Hat', price: 20 })
    expect(useCartStore.getState().total()).toBe(120)
  })
})
