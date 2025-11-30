// import api from './axios'

export interface ListingFilter {
    type?: 'sale' | 'rent'
    minPrice?: number
    maxPrice?: number
    beds?: number
}

export const getListings = async (_filters: ListingFilter = {}) => {
    // In a real app, we would use api.get('/listings', { params: filters })
    // For now, we return mock data
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                data: [
                    // Mock data could go here or be imported
                ]
            })
        }, 500)
    })
}

export const getListing = async (id: string) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                data: {
                    id,
                    title: 'Mock Listing',
                    // ...
                }
            })
        }, 500)
    })
}
