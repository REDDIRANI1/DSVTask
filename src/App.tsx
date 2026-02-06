import { useState, useEffect } from 'react';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import Modal from './components/Modal';
import userService from './services/api';
import { User } from './config/formSchema';
import { FieldValues } from 'react-hook-form';
import './App.css';

/**
 * Main Application Component
 * 
 * Manages the complete CRUD workflow for user management
 */
function App() {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    // Fetch users on component mount
    useEffect(() => {
        fetchUsers();
    }, []);

    // Auto-dismiss messages after 5 seconds
    useEffect(() => {
        if (error || successMessage) {
            const timer = setTimeout(() => {
                setError(null);
                setSuccessMessage(null);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [error, successMessage]);

    /**
     * Fetch all users from API
     */
    const fetchUsers = async (): Promise<void> => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await userService.getAllUsers();
            setUsers(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Handle create user
     */
    const handleCreateUser = async (userData: FieldValues): Promise<void> => {
        setIsLoading(true);
        setError(null);
        try {
            const newUser = await userService.createUser(userData as Omit<User, 'id'>);
            setUsers([...users, newUser]);
            setSuccessMessage('User created successfully!');
            setIsModalOpen(false);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Handle update user
     */
    const handleUpdateUser = async (userData: FieldValues): Promise<void> => {
        if (!editingUser?.id) return;

        setIsLoading(true);
        setError(null);
        try {
            const updatedUser = await userService.updateUser(
                editingUser.id,
                userData as Omit<User, 'id'>
            );
            setUsers(users.map(user =>
                user.id === editingUser.id ? updatedUser : user
            ));
            setSuccessMessage('User updated successfully!');
            setIsModalOpen(false);
            setEditingUser(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Handle delete user
     */
    const handleDeleteUser = async (userId: string): Promise<void> => {
        if (!window.confirm('Are you sure you want to delete this user?')) {
            return;
        }

        setIsLoading(true);
        setError(null);
        try {
            await userService.deleteUser(userId);
            setUsers(users.filter(user => user.id !== userId));
            setSuccessMessage('User deleted successfully!');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Open modal for creating new user
     */
    const handleOpenCreateModal = (): void => {
        setEditingUser(null);
        setIsModalOpen(true);
    };

    /**
     * Open modal for editing user
     */
    const handleOpenEditModal = (user: User): void => {
        setEditingUser(user);
        setIsModalOpen(true);
    };

    /**
     * Close modal and reset state
     */
    const handleCloseModal = (): void => {
        setIsModalOpen(false);
        setEditingUser(null);
    };

    /**
     * Handle form submission
     */
    const handleFormSubmit = (data: FieldValues): void => {
        if (editingUser) {
            handleUpdateUser(data);
        } else {
            handleCreateUser(data);
        }
    };

    return (
        <div className="app">
            {/* Header */}
            <header className="app-header">
                <div className="header-content">
                    <div className="header-left">
                        <h1 className="app-title">
                            <span className="title-icon">👥</span>
                            User Management System
                        </h1>
                        <p className="app-subtitle">Manage your users with ease</p>
                    </div>
                    <button
                        onClick={handleOpenCreateModal}
                        className="btn btn-primary btn-create"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Add New User
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="app-main">
                <div className="container">
                    {/* Error Message */}
                    {error && (
                        <div className="alert alert-error">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                            {error}
                            <button onClick={() => setError(null)} className="alert-close">×</button>
                        </div>
                    )}

                    {/* Success Message */}
                    {successMessage && (
                        <div className="alert alert-success">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                <polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                            {successMessage}
                            <button onClick={() => setSuccessMessage(null)} className="alert-close">×</button>
                        </div>
                    )}

                    {/* User List */}
                    <UserList
                        users={users}
                        onEdit={handleOpenEditModal}
                        onDelete={handleDeleteUser}
                        isLoading={isLoading}
                    />
                </div>
            </main>

            {/* Modal for Create/Edit */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingUser ? 'Edit User' : 'Create New User'}
            >
                <UserForm
                    defaultValues={editingUser || {}}
                    onSubmit={handleFormSubmit}
                    onCancel={handleCloseModal}
                    isLoading={isLoading}
                    submitLabel={editingUser ? 'Update User' : 'Create User'}
                />
            </Modal>

            {/* Footer */}
            <footer className="app-footer">
                <p>Built with React + TypeScript • Extensible Architecture • Schema-Driven Forms</p>
            </footer>
        </div>
    );
}

export default App;
