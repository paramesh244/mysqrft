// import api from './axios'

export const login = async (_credentials: any) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                data: {
                    user: { id: '1', name: 'John Doe', email: 'john@example.com' },
                    token: 'mock-token'
                }
            })
        }, 1000)
    })
}

export const signup = async (data: any) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                data: {
                    user: { id: '1', name: data.name, email: data.email },
                    token: 'mock-token'
                }
            })
        }, 1000)
    })
}
