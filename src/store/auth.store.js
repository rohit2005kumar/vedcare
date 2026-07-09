let authState = {
  user: null,
  isAdmin: false,
}

export const authStore = {
  getSnapshot: () => authState,
  setUser: (user) => {
    authState = {
      user,
      isAdmin: ['admin', 'super_admin'].includes(user?.role),
    }
  },
  clear: () => {
    authState = { user: null, isAdmin: false }
  },
}
