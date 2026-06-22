# Admin Dashboard - Complete Setup Guide

## Overview
The Admin Dashboard is a comprehensive management interface for the December Delights Coffee Franchise Platform. It provides complete control over franchise applications, products, orders, customers, payments, and more.

## Features Implemented

### 1. Admin Dashboard (Home)
- **Location**: `/admin`
- **Features**:
  - 6 Key metrics cards (Total Revenue, Orders, Customers, Applications, Approved Franchises, Pending Applications)
  - Revenue trend chart
  - Applications trend chart
  - Recent activity feed
  - Sample data for demonstration

### 2. Franchise Applications Management
- **Location**: `/admin/applications`
- **Features**:
  - List all franchise applications with search
  - Filter by application status (Pending, Under Review, Approved, Rejected)
  - View application details in modal
  - Approve/Reject/Mark as Under Review actions
  - Responsive table with sorting

### 3. Products Module
- **Location**: `/admin/products`
- **Features**:
  - Complete CRUD operations (Create, Read, Update, Delete)
  - Product categories (Coffee, Equipment, Accessories, Franchise Kit)
  - Price and stock management
  - Product image URL support
  - Search and filter by category
  - Availability status tracking

### 4. Orders Management
- **Location**: `/admin/orders`
- **Features**:
  - View all customer orders
  - Order status tracking (Pending, Processing, Delivered, Cancelled)
  - Order details with line items
  - Customer information display
  - Update order status directly from dashboard
  - Search by order number or customer

### 5. Customers Module
- **Location**: `/admin/customers`
- **Features**:
  - Customer list with search
  - View detailed customer profile
  - Total orders count
  - Total amount spent
  - Loyalty points tracking
  - Join date information

### 6. Payments Module
- **Location**: `/admin/payments`
- **Features**:
  - Payment history with search
  - Payment status filtering
  - Revenue summary cards
  - Export to CSV functionality
  - Transaction details
  - Payment provider tracking (Razorpay, Stripe, Manual)

### 7. Franchise Partners
- **Location**: `/admin/franchises`
- **Features**:
  - Add new franchise partners
  - View partner locations and details
  - Monthly sales and revenue tracking
  - Filter by city
  - Active/Inactive status management
  - Contact information display

### 8. Reports Module
- **Location**: `/admin/reports`
- **Features**:
  - Sales report (Orders, Revenue, AOV, New Customers)
  - Revenue report with cards view
  - Franchise report (Active franchises, Applications)
  - Export to CSV and Excel
  - Monthly performance metrics

### 9. Content Management
- **Location**: `/admin/content`
- **Features**:
  - Edit website content blocks
  - Support for multiple content types:
    - Hero section
    - About Us
    - Contact Info
    - Franchise Info
    - Terms & Conditions
    - Privacy Policy
  - Publish/Draft status
  - Image URL support

### 10. Settings
- **Location**: `/admin/settings`
- **Features**:
  - Site name configuration
  - Contact email and phone
  - Logo URL management
  - Site URL configuration
  - Maintenance mode toggle
  - Success/Error feedback

### 11. User Management
- **Location**: `/admin/users`
- **Features**:
  - Manage admin users only
  - Role assignment (Super Admin, Admin, Franchise Manager, Sales Manager)
  - User status management (Active/Inactive)
  - Search by name or email
  - Filter by role

## Database Schema Updates

### New Enums
- `OrderStatus`: PENDING, PROCESSING, DELIVERED, CANCELLED, REFUNDED
- `ProductCategory`: COFFEE, EQUIPMENT, ACCESSORIES, FRANCHISE_KIT
- `ContentType`: HERO, ABOUT_US, CONTACT_INFO, FRANCHISE_INFO, TERMS_CONDITIONS, PRIVACY_POLICY

### Updated UserRole Enum
Added: SUPER_ADMIN, FRANCHISE_MANAGER, SALES_MANAGER

### New Models
1. **Product**
   - name, description, category, price
   - imageUrl, sku, stock, isAvailable
   - Relationships: OrderItem[]

2. **Order**
   - orderNumber (unique), userId
   - status, totalAmount, shippingAddress
   - Relationships: User, OrderItem[], Payment[]

3. **OrderItem**
   - orderId, productId, quantity, price
   - Line item relationship between Order and Product

4. **CustomerProfile**
   - userId (unique), companyName
   - address, city, state, zipCode, country
   - totalOrders, totalSpent, loyaltyPoints

5. **FranchisePartner**
   - ownerName, email, mobile
   - branchLocation, city, state, zipCode
   - monthlySales, revenue, isActive

6. **Payment** (Updated)
   - Now supports both applicationId and orderId
   - amount, currency, status, provider
   - providerOrderId, transactionId, receiptNumber

7. **SiteSettings**
   - siteName, contactEmail, contactPhone
   - logoUrl, siteUrl, maintenanceMode

8. **ContentBlock**
   - type (unique), title, content
   - imageUrl, order, isPublished

## Installation & Setup

### 1. Update Prisma Schema
The schema has been updated in `prisma/schema.prisma`

### 2. Run Database Migration
```bash
npm run prisma:migrate
```

### 3. Generate Prisma Client
```bash
npm run prisma:generate
```

### 4. Seed Database (Optional)
```bash
npm run prisma:seed
```

This will create:
- Sample admin users
- Sample products
- Sample franchise partners
- Sample content blocks
- Site settings

## File Structure

```
app/
├── admin/
│   ├── layout.tsx                 # Admin layout with sidebar
│   ├── page.tsx                   # Dashboard home
│   ├── applications/page.tsx       # Applications module
│   ├── products/page.tsx           # Products module
│   ├── orders/page.tsx             # Orders module
│   ├── customers/page.tsx          # Customers module
│   ├── payments/page.tsx           # Payments module
│   ├── franchises/page.tsx         # Franchise partners
│   ├── reports/page.tsx            # Reports module
│   ├── content/page.tsx            # Content management
│   ├── settings/page.tsx           # Settings
│   └── users/page.tsx              # User management
├── actions/
│   └── admin.ts                    # Server actions for admin operations
├── api/
│   └── admin/
│       └── dashboard/route.ts      # Dashboard stats API
components/
├── admin/
│   ├── dashboard-card.tsx          # Reusable card component
│   └── data-table.tsx              # Reusable table component
lib/
├── admin-utils.ts                  # Admin utility functions
├── auth.ts                         # Auth utilities
└── prisma.ts                       # Prisma client
scripts/
├── seed.ts                         # Database seed script
└── create-admin.mjs               # Admin user creation
middleware.ts                       # Route protection middleware
```

## Server Actions

All CRUD operations are handled via server actions in `app/actions/admin.ts`:

- `getApplications()` - Fetch franchise applications
- `updateApplicationStatus()` - Update application status
- `getProducts()` - Fetch products
- `createProduct()` - Create new product
- `updateProduct()` - Update product
- `deleteProduct()` - Delete product
- `getOrders()` - Fetch orders
- `updateOrderStatus()` - Update order status
- `getCustomers()` - Fetch customers
- `getPayments()` - Fetch payments
- `getFranchisePartners()` - Fetch franchise partners
- `createFranchisePartner()` - Create franchise partner
- `getContentBlocks()` - Fetch content
- `updateContentBlock()` - Update content
- `getSettings()` - Fetch site settings
- `updateSettings()` - Update settings
- `getAdminUsers()` - Fetch admin users
- `updateAdminUser()` - Update admin user role/status

## Styling

All components use:
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Responsive design** (Mobile-first approach)
- **Consistent color scheme** (Blue, Green, Orange, Purple)

## API Routes

- `GET /api/admin/dashboard` - Get dashboard statistics

## Security Features

1. **Middleware Protection** (`middleware.ts`)
   - Checks for valid session on admin routes
   - Redirects unauthenticated users to login

2. **Role-Based Access Control**
   - Only SUPER_ADMIN can access Settings and User Management
   - Other admins have limited access based on role

3. **Session Management**
   - Uses SESSION_COOKIE_NAME for authentication
   - Server-side session validation

## Customization

### Add New Admin Page
1. Create `app/admin/[module]/page.tsx`
2. Use server actions from `app/actions/admin.ts`
3. Import reusable components (DashboardCard, DataTable)
4. Add sidebar item in `app/admin/layout.tsx`

### Add New Prisma Model
1. Update `prisma/schema.prisma`
2. Run `npm run prisma:migrate`
3. Create server actions
4. Create admin page

## Testing

Create a test admin user:
```bash
npm run auth:create-admin
```

Then access the admin dashboard at `/admin`

## Performance Optimizations

- Server-side pagination for large datasets
- Efficient database queries with indexes
- Reusable components to reduce bundle size
- Client-side caching with React state
- Image optimization with Next.js Image

## Future Enhancements

- [ ] Advanced analytics with charts
- [ ] Role-based permissions matrix
- [ ] Audit logs for all admin actions
- [ ] Bulk operations (Delete, Update multiple)
- [ ] Email notifications for updates
- [ ] Two-factor authentication
- [ ] Admin activity dashboard
- [ ] Advanced search with filters
- [ ] Data export to multiple formats
- [ ] API rate limiting

## Troubleshooting

### Missing sidebar items
- Verify sidebar items are added in `app/admin/layout.tsx`
- Check route paths match folder structure

### Database errors
- Run `npm run prisma:generate` after schema changes
- Check DATABASE_URL in .env
- Run migrations: `npm run prisma:migrate`

### Authentication issues
- Verify SESSION_COOKIE_NAME in middleware
- Check session creation in auth.ts
- Ensure cookies are enabled

## Support

For issues or questions about the admin dashboard, refer to:
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
