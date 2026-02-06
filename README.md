# User Management CRUD Application

A modern, extensible React + TypeScript CRUD application for managing user data with a schema-driven architecture that makes adding new fields incredibly simple.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite)
![License](https://img.shields.io/badge/license-MIT-blue)

## 🚀 Features

- ✅ **Full CRUD Operations** - Create, Read, Update, and Delete users
- 🎨 **Modern UI Design** - Beautiful dark theme with vibrant gradients and smooth animations
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile devices
- 🔧 **Schema-Driven Architecture** - Add new fields without touching component code
- ✔️ **Form Validation** - Comprehensive validation with helpful error messages
- ⚡ **Real-time Feedback** - Loading states, success messages, and error handling
- 🎯 **Clean Code** - Well-structured, documented, and maintainable codebase
- 🔌 **API Integration** - Ready to connect to any REST API
- 💎 **TypeScript** - Full type safety and better developer experience

## 📋 Table of Contents

- [Demo](#demo)
- [Installation](#installation)
- [Usage](#usage)
- [Adding New Fields](#adding-new-fields)
- [Project Structure](#project-structure)
- [API Configuration](#api-configuration)
- [Deployment](#deployment)
- [Technologies Used](#technologies-used)
- [Design Decisions](#design-decisions)

## 🎬 Demo

**Live Application:** [Your Deployment URL Here]

**Repository:** [GitHub Repository URL]

## 🛠️ Installation

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd DSVTask
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development servers**
   
   The application uses json-server as a mock API. You can start both the API and the React app simultaneously:

   ```bash
   npm run start:all
   ```

   Or run them separately in different terminals:

   **Terminal 1 - Start the mock API:**
   ```bash
   npm run api
   ```

   **Terminal 2 - Start the React app:**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:5173` to view the application.
   
   The mock API will be running on `http://localhost:3001`

## 📖 Usage

### Basic Operations

1. **View Users** - All users are displayed in a responsive table on the main page
2. **Create User** - Click the "Add New User" button to open the form modal
3. **Edit User** - Click the "Edit" button on any user row to modify their information
4. **Delete User** - Click the "Delete" button to remove a user (with confirmation)

### Form Validation

All fields include validation:
- **First Name & Last Name**: 2-50 characters, letters only
- **Phone Number**: Valid phone format (supports various formats)
- **Email**: Valid email address format

## ✨ Adding New Fields

This is where the application truly shines! Adding new fields requires **only one file change**.

### Step-by-Step Guide

1. **Open the schema configuration file:**
   ```
   src/config/formSchema.ts
   ```

2. **Add your new field to the `fields` array:**
   ```typescript
   {
     name: 'dateOfBirth',           // Field identifier
     label: 'Date of Birth',        // Display label
     type: 'date',                  // Input type
     required: false,               // Is it mandatory?
     validation: {
       pattern: null,               // Regex pattern (optional)
       message: 'Please enter a valid date'
     },
     placeholder: 'Select your birth date'
   }
   ```

3. **That's it!** The field will automatically appear in:
   - ✅ The create form
   - ✅ The edit form
   - ✅ The user list table
   - ✅ All validation logic
   - ✅ API requests

### Example: Adding Multiple Fields

```javascript
// Add these to the fields array in formSchema.js
{
  name: 'address',
  label: 'Address',
  type: 'text',
  required: false,
  validation: {
    pattern: /^.{5,200}$/,
    message: 'Address must be 5-200 characters'
  },
  placeholder: '123 Main St, City, State'
},
{
  name: 'dateOfBirth',
  label: 'Date of Birth',
  type: 'date',
  required: false,
  validation: {
    pattern: null,
    message: 'Please enter a valid date'
  },
  placeholder: ''
},
{
  name: 'company',
  label: 'Company',
  type: 'text',
  required: false,
  validation: {
    pattern: /^[A-Za-z0-9\s&.,'-]{2,100}$/,
    message: 'Please enter a valid company name'
  },
  placeholder: 'Acme Corporation'
}
```

### Supported Input Types

- `text` - Standard text input
- `email` - Email input with browser validation
- `tel` - Telephone number input
- `date` - Date picker
- `number` - Numeric input
- `url` - URL input
- Any other HTML5 input type

## 📁 Project Structure

```
DSVTask/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── UserForm.tsx     # Dynamic form component
│   │   ├── UserForm.css
│   │   ├── UserList.tsx     # User table component
│   │   ├── UserList.css
│   │   ├── Modal.tsx        # Modal wrapper component
│   │   └── Modal.css
│   ├── config/              # Configuration files
│   │   └── formSchema.ts    # ⭐ Field definitions (add fields here!)
│   ├── services/            # API integration
│   │   └── api.ts           # API service layer
│   ├── App.tsx              # Main application component
│   ├── App.css              # Main application styles
│   ├── main.tsx             # Application entry point
│   ├── index.css            # Global styles
│   └── vite-env.d.ts        # TypeScript environment definitions
├── db.json                  # Mock database for json-server
├── .env                     # Environment variables
├── tsconfig.json            # TypeScript configuration
├── package.json
└── README.md
```

## 🔌 API Configuration

### Using the Mock API (Development)

The application comes with json-server configured for local development. The mock data is stored in `db.json`.

### Connecting to a Real API

1. **Update the environment variable:**
   
   Edit `.env` file:
   ```env
   VITE_API_URL=https://your-api.com/api/users
   ```

2. **Ensure your API supports these endpoints:**
   - `GET /users` - Get all users
   - `GET /users/:id` - Get single user
   - `POST /users` - Create user
   - `PUT /users/:id` - Update user
   - `DELETE /users/:id` - Delete user

3. **API Response Format:**
   
   Your API should return user objects with the field names matching your schema:
   ```json
   {
     "id": "1",
     "firstName": "John",
     "lastName": "Doe",
     "phoneNumber": "+1 (555) 123-4567",
     "email": "john.doe@example.com"
   }
   ```

### Customizing API Service

If your API has different endpoints or authentication requirements, modify `src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${yourToken}` // Add auth if needed
  },
});
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Deployment Platforms

#### Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Set environment variables in Vercel dashboard:
   - `VITE_API_URL` = Your production API URL

#### Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Deploy:
   ```bash
   netlify deploy --prod
   ```

3. Configure environment variables in Netlify dashboard

#### GitHub Pages

1. Install gh-pages:
   ```bash
   npm install -D gh-pages
   ```

2. Add to package.json:
   ```json
   "scripts": {
     "deploy": "vite build && gh-pages -d dist"
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

### Important Deployment Notes

- Remember to update `VITE_API_URL` to point to your production API
- Ensure CORS is properly configured on your API server
- Test all CRUD operations after deployment

## 🛠️ Technologies Used

- **React 19.2.0** - UI library
- **TypeScript 5.x** - Type-safe JavaScript
- **Vite 7.2.4** - Build tool and dev server
- **React Hook Form 7.71.1** - Form state management and validation
- **Axios 1.13.4** - HTTP client for API requests
- **JSON Server 1.0.0** - Mock REST API for development
- **CSS3** - Modern styling with custom properties and animations

## 💡 Design Decisions

### 1. Schema-Driven Architecture

**Decision:** Use a centralized configuration file for form fields.

**Rationale:** 
- Eliminates code duplication
- Makes the application highly extensible
- Reduces the chance of bugs when adding fields
- Separates data structure from UI logic

### 2. Component Structure

**Decision:** Create small, focused, reusable components.

**Rationale:**
- Easier to test and maintain
- Promotes code reusability
- Clear separation of concerns
- Better performance through React's reconciliation

### 3. Form Management

**Decision:** Use React Hook Form instead of manual state management.

**Rationale:**
- Reduces boilerplate code
- Better performance (uncontrolled components)
- Built-in validation support
- Excellent developer experience

### 4. Styling Approach

**Decision:** Use vanilla CSS with CSS custom properties instead of a CSS-in-JS library.

**Rationale:**
- No runtime overhead
- Better performance
- Easier to customize and theme
- No additional dependencies
- Full control over styling

### 5. API Service Layer

**Decision:** Centralize all API calls in a dedicated service file.

**Rationale:**
- Single source of truth for API logic
- Easy to swap out API implementations
- Consistent error handling
- Easier to add authentication or interceptors

### 6. Error Handling

**Decision:** Implement comprehensive error handling with user-friendly messages.

**Rationale:**
- Better user experience
- Easier debugging
- Graceful degradation
- Clear feedback for all operations

### 7. Responsive Design

**Decision:** Mobile-first responsive design with CSS Grid and Flexbox.

**Rationale:**
- Works on all devices
- No framework dependencies
- Better accessibility
- Future-proof approach

## 🎨 UI/UX Highlights

- **Dark Theme** - Modern, easy on the eyes
- **Vibrant Gradients** - Eye-catching and professional
- **Smooth Animations** - Micro-interactions enhance user experience
- **Loading States** - Clear feedback during async operations
- **Empty States** - Helpful messages when no data exists
- **Responsive Tables** - Card layout on mobile devices
- **Accessible** - Keyboard navigation and focus states
- **Form Validation** - Real-time feedback with helpful error messages

## 📝 Assumptions

1. **API Format:** The API follows RESTful conventions with JSON responses
2. **User IDs:** The API generates and manages user IDs
3. **Field Types:** All current fields are text-based or email/phone formats
4. **Browser Support:** Modern browsers with ES6+ support
5. **Network:** Stable internet connection for API calls

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Your Name**
- Email: dsvreact@gmail.com
- GitHub: [Your GitHub Profile]

## 🙏 Acknowledgments

- Built as part of the DSV React Developer Assessment
- Designed with extensibility and maintainability as core principles

---

**Note:** This application demonstrates best practices in React development, including component composition, state management, form handling, API integration, and responsive design. The schema-driven architecture ensures that the application can grow and adapt to changing requirements with minimal code changes.
