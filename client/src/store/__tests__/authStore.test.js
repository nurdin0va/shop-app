import { useAuthStore } from '../authStore'

describe('authStore', () => {
  beforeEach(() => {
    useAuthStore.getState().logout()
  })

  it('starts with no user', () => {
    expect(useAuthStore.getState().user).toBeNull()
    expect(useAuthStore.getState().token).toBeNull()
  })

  it('setAuth stores user and token', () => {
    const user = { _id: '1', name: 'Test', email: 'test@test.com', role: 'user' }
    useAuthStore.getState().setAuth(user, 'my-token')
    expect(useAuthStore.getState().user).toEqual(user)
    expect(useAuthStore.getState().token).toBe('my-token')
  })

  it('logout clears user and token', () => {
    useAuthStore.getState().setAuth({ _id: '1', name: 'Test' }, 'token')
    useAuthStore.getState().logout()
    expect(useAuthStore.getState().user).toBeNull()
    expect(useAuthStore.getState().token).toBeNull()
  })
})
