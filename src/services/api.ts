import axios, { AxiosInstance } from 'axios';
import { User } from '../config/formSchema';

/**
 * API Configuration
 * 
 * Change this URL to point to your actual API endpoint
 * For development with json-server, use: http://localhost:3001/users
 */
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/users';

const api: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

/**
 * User API Service
 * All CRUD operations for user management
 */
export const userService = {
    /**
     * Get all users
     * @returns {Promise<User[]>} Array of users
     */
    getAllUsers: async (): Promise<User[]> => {
        try {
            const response = await api.get<User[]>('/');
            return response.data;
        } catch (error) {
            throw new Error(
                axios.isAxiosError(error) && error.response?.data?.message
                    ? error.response.data.message
                    : 'Failed to fetch users'
            );
        }
    },

    /**
     * Get a single user by ID
     * @param {string} id - User ID
     * @returns {Promise<User>} User object
     */
    getUserById: async (id: string): Promise<User> => {
        try {
            const response = await api.get<User>(`/${id}`);
            return response.data;
        } catch (error) {
            throw new Error(
                axios.isAxiosError(error) && error.response?.data?.message
                    ? error.response.data.message
                    : 'Failed to fetch user'
            );
        }
    },

    /**
     * Create a new user
     * @param {User} userData - User data object
     * @returns {Promise<User>} Created user object
     */
    createUser: async (userData: Omit<User, 'id'>): Promise<User> => {
        try {
            const response = await api.post<User>('/', userData);
            return response.data;
        } catch (error) {
            throw new Error(
                axios.isAxiosError(error) && error.response?.data?.message
                    ? error.response.data.message
                    : 'Failed to create user'
            );
        }
    },

    /**
     * Update an existing user
     * @param {string} id - User ID
     * @param {User} userData - Updated user data
     * @returns {Promise<User>} Updated user object
     */
    updateUser: async (id: string, userData: Omit<User, 'id'>): Promise<User> => {
        try {
            const response = await api.put<User>(`/${id}`, userData);
            return response.data;
        } catch (error) {
            throw new Error(
                axios.isAxiosError(error) && error.response?.data?.message
                    ? error.response.data.message
                    : 'Failed to update user'
            );
        }
    },

    /**
     * Delete a user
     * @param {string} id - User ID
     * @returns {Promise<void>} Success response
     */
    deleteUser: async (id: string): Promise<void> => {
        try {
            await api.delete(`/${id}`);
        } catch (error) {
            throw new Error(
                axios.isAxiosError(error) && error.response?.data?.message
                    ? error.response.data.message
                    : 'Failed to delete user'
            );
        }
    },
};

export default userService;
