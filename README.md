# User Management Module 🎯

A comprehensive User Management Module built with React, TypeScript, Tailwind CSS, Shadcn UI, and TanStack React Query. Features advanced state management, optimistic updates, concurrent mutation handling, and undo functionality.

## ✨ Features

### Core Features
- **User Listing Page** - Display, search, filter, and sort users
- **User Form** - Create and edit users with validation
- **Advanced State Management** - Optimistic updates with rollback
- **Concurrent Mutation Handling** - Handle race conditions gracefully
- **Undo Functionality** - Restore bulk deleted users within 5 seconds
- **Theme Toggle** - Dark/light mode support
- **Toast Notifications** - User feedback for all actions

### Bonus Features
- **Analytics Dashboard** - Data visualization with user statistics
- **Responsive Design** - Mobile-friendly interface
- **Debounced Search** - Optimized search performance
- **Avatar Support** - User profile images

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and install dependencies:**
```bash
npm install
```

2. **Start the development server:**
```bash
npm run dev
```

3. **Open your browser:**
Navigate to `http://localhost:5173`

## 🧰 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Shadcn UI** - Component library
- **TanStack React Query** - Data fetching and caching
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **React Router** - Navigation
- **Sonner** - Toast notifications
- **Lucide React** - Icons

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # Shadcn UI components
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
├── hooks/
│   └── useUsers.ts      # React Query hooks
├── lib/
│   ├── api.ts          # Mock API functions
│   ├── utils.ts        # Utility functions
│   └── validations.ts  # Zod schemas
├── pages/
│   ├── UserListPage.tsx
│   ├── UserFormPage.tsx
│   └── AnalyticsPage.tsx
├── types/
│   └── user.ts         # TypeScript types
├── App.tsx
├── main.tsx
└── index.css
```

## 🎯 Key Features Explained

### Optimistic Updates
- Changes appear instantly in the UI
- Automatic rollback on API failures
- Clear error messages and state restoration

### Concurrent Mutation Handling
- Detects 404 responses during form submission
- Handles race conditions between multiple users
- Provides clear feedback for conflicts

### Advanced Search & Filtering
- Debounced search (300ms delay)
- Filter by role and status
- Sort by name, email, or creation date
- Clear filters functionality

## 🔧 API Integration

The app integrates with MockAPI (https://68ff8c08e02b16d1753e6ed3.mockapi.io/maia/api/v1) providing:
- Real HTTP requests to external API
- Full CRUD operations (GET, POST, PUT, DELETE)
- Persistent data storage
- Realistic network behavior

## 🎨 UI/UX Features

### Theme Support
- Light/dark mode toggle
- System preference detection
- Persistent theme storage

### Responsive Design
- Mobile-first approach
- Adaptive layouts
- Touch-friendly interactions

### Accessibility
- Keyboard navigation
- Screen reader support
- ARIA labels and roles
- Focus management

## 📊 Analytics Dashboard

The analytics page provides:
- User statistics overview
- Role distribution charts
- Status distribution visualization
- Registration trends (last 6 months)
- Recent user activity

## 🧪 Testing Error Scenarios

The application handles various error scenarios:
- Network connectivity issues
- API server errors (404, 500, etc.)
- Optimistic update rollbacks
- Concurrent modification detection
- User feedback systems

## 🚀 Production Considerations

For production deployment:

1. **API Configuration:**
   - Update `BASE_URL` in `src/lib/api.ts` for your production API
   - Configure proper error handling
   - Add authentication headers

2. **Environment Variables:**
   - API base URL
   - Authentication tokens
   - Feature flags

3. **Performance:**
   - Enable React Query persistence
   - Add proper caching strategies
   - Implement pagination for large datasets

4. **Security:**
   - Input sanitization
   - CSRF protection
   - Rate limiting

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Assessment Criteria Met

✅ **User Listing Page** - Complete with search, filter, sort, and bulk actions  
✅ **User Form** - Create/edit with validation and error handling  
✅ **Optimistic Updates** - Instant UI feedback with rollback capability  
✅ **Concurrent Mutations** - Race condition handling and conflict resolution  
✅ **Undo Functionality** - 5-second bulk delete undo with edge case handling  
✅ **Theme Support** - Dark/light mode with persistence  
✅ **Toast Notifications** - Comprehensive user feedback system  
✅ **Analytics Dashboard** - Data visualization and insights  
✅ **Responsive Design** - Mobile-friendly interface  
✅ **TypeScript** - Full type safety throughout the application

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.