
const ACCOUNTS_STORAGE_KEY = 'sme-shopkart-accounts'

const getAccounts = () => {
  try {
    return JSON.parse(
      localStorage.getItem(ACCOUNTS_STORAGE_KEY) || '[]',
    )
  } catch {
    return []
  }
}

const saveAccounts = (accounts) => {
  localStorage.setItem(
    ACCOUNTS_STORAGE_KEY,
    JSON.stringify(accounts),
  )
}

const hashPassword = async (password, salt) => {
  const encoder = new TextEncoder()

  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: encoder.encode(salt),
      iterations: 310000,
      hash: 'SHA-256',
    },
    keyMaterial,
    256,
  )

  return Array.from(new Uint8Array(derivedBits))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

const createSalt = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(16))

  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

const getPublicCustomer = (account) => ({
  id: account.id,
  name: account.name,
  email: account.email,
  phone: account.phone,
  createdAt: account.createdAt,
})

const authService = {
  async register({ name, email, phone, password }) {
    const accounts = getAccounts()
    const normalizedEmail = email.trim().toLowerCase()

    if (
      accounts.some((account) => account.email === normalizedEmail)
    ) {
      throw new Error('An account with this email already exists.')
    }

    const salt = createSalt()
    const passwordHash = await hashPassword(password, salt)

    const account = {
      id: `CUST-${crypto.randomUUID()}`,
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      salt,
      passwordHash,
      createdAt: new Date().toISOString(),
    }

    saveAccounts([...accounts, account])

    return getPublicCustomer(account)
  },

  async login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase()

    const account = getAccounts().find(
      (item) => item.email === normalizedEmail,
    )

    if (!account) {
      throw new Error('Invalid email or password.')
    }

    const passwordHash = await hashPassword(
      password,
      account.salt,
    )

    if (passwordHash !== account.passwordHash) {
      throw new Error('Invalid email or password.')
    }

    return getPublicCustomer(account)
  },

  updateProfile({ customerId, name, phone }) {
    const accounts = getAccounts()

    const accountIndex = accounts.findIndex(
      (account) => account.id === customerId,
    )

    if (accountIndex === -1) {
      throw new Error('Customer account not found.')
    }

    const updatedAccount = {
      ...accounts[accountIndex],
      name: name.trim(),
      phone: phone.trim(),
    }

    accounts[accountIndex] = updatedAccount

    saveAccounts(accounts)

    return getPublicCustomer(updatedAccount)
  },
}

export default authService
