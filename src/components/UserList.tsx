import { userFormSchema, User } from '../config/formSchema';
import './UserList.css';

interface UserListProps {
    users?: User[];
    onEdit: (user: User) => void;
    onDelete: (id: string) => void;
    isLoading?: boolean;
}

/**
 * User List Component
 * 
 * Displays users in a responsive table format.
 * Automatically adapts to new fields added to the schema.
 */
const UserList: React.FC<UserListProps> = ({
    users = [],
    onEdit,
    onDelete,
    isLoading = false
}) => {
    if (isLoading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading users...</p>
            </div>
        );
    }

    if (users.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">👥</div>
                <h3>No Users Found</h3>
                <p>Get started by creating your first user.</p>
            </div>
        );
    }

    return (
        <div className="user-list-container">
            <div className="table-responsive">
                <table className="user-table">
                    <thead>
                        <tr>
                            {userFormSchema.fields.map((field) => (
                                <th key={field.name}>{field.label}</th>
                            ))}
                            <th className="actions-column">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} className="user-row">
                                {userFormSchema.fields.map((field) => (
                                    <td key={field.name} data-label={field.label}>
                                        {user[field.name] || '-'}
                                    </td>
                                ))}
                                <td className="actions-cell" data-label="Actions">
                                    <div className="action-buttons">
                                        <button
                                            onClick={() => onEdit(user)}
                                            className="btn btn-edit"
                                            title="Edit user"
                                        >
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                            </svg>
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => {
                                                if (user.id) {
                                                    onDelete(user.id);
                                                }
                                            }}
                                            className="btn btn-delete"
                                            title="Delete user"
                                        >
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <polyline points="3 6 5 6 21 6" />
                                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                            </svg>
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="user-count">
                Showing {users.length} {users.length === 1 ? 'user' : 'users'}
            </div>
        </div>
    );
};

export default UserList;
