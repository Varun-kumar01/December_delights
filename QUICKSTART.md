# 🚀 Quick Start Guide - Admin Dashboard

## Prerequisites
- Node.js 18+
- PostgreSQL 15+
- npm or yarn

## Installation Steps

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Update Environment Variables
Ensure your `.env` file has:
```
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
SESSION_SECRET="your-secret-key-32-chars-minimum"
```

### 3️⃣ Run Database Migrations
```bash
npm run prisma:migrate
```

When prompted, enter a name like: `init_admin_dashboard`

### 4️⃣ Generate Prisma Client
```bash
npm run prisma:generate
```

### 5️⃣ (Optional) Seed Database
```bash
npm run prisma:seed
```

This creates:
- Admin users
- Sample products
- Franchise partners
- Content blocks
- Site settings

### 6️⃣ Start Development Server
```bash
npm run dev
```

### 7️⃣ Access Admin Dashboard
Open your browser and go to:
```
http://localhost:3000/admin
```

---

## 📚 Module Guide

| Module | URL | Features |
|--------|-----|----------|
| Dashboard | `/admin` | Overview, charts, recent activity |
| Applications | `/admin/applications` | View, approve, reject applications |
| Products | `/admin/products` | Create, edit, delete products |
| Orders | `/admin/orders` | Track orders, update status |
| Customers | `/admin/customers` | View customer profiles & spending |
| Payments | `/admin/payments` | Payment history, export CSV |
| Franchises | `/admin/franchises` | Manage franchise partners |
| Reports | `/admin/reports` | Sales, revenue, franchise reports |
| Content | `/admin/content` | Edit website content |
| Settings | `/admin/settings` | Site configuration |
| Users | `/admin/users` | Manage admin users & roles |

---

## 🔑 Admin Roles

### SUPER_ADMIN
- Full access to all modules
- Can manage users and settings

### ADMIN
- Access to most modules
- Cannot access user management

### FRANCHISE_MANAGER
- Focus on franchise operations
- Applications and partners

### SALES_MANAGER
- Focus on sales and products
- Orders, payments, customers

---

## 🛠️ Common Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Database management
npm run db:start
npm run db:stop
npm run db:status

# Prisma
npm run prisma:migrate
npm run prisma:generate
npm run prisma:seed

# Linting
npm run lint
```

---

## 📝 Sample Data

After running seed script, you'll have:

### Users
- **Email**: admin@decemberdelights.com
- **Role**: SUPER_ADMIN
- **Email**: manager@decemberdelights.com
- **Role**: FRANCHISE_MANAGER

### Products
1. Premium Arabica Beans (₹599.99)
2. Robusta Blend (₹449.99)
3. Espresso Machine Pro (₹24,999.99)
4. Coffee Grinder (₹3,999.99)

### Franchise Partners
1. Delhi - Raj Kumar
2. Mumbai - Priya Sharma

---

## 🎨 Customization

### Change Colors
Edit color classes in component files:
- `bg-blue-600` → Change to your brand color
- `text-blue-800` → Adjust text color
- Check `components/admin/` files

### Add New Admin Page
1. Create `app/admin/[module]/page.tsx`
2. Import server actions from `app/actions/admin.ts`
3. Use DataTable or DashboardCard components
4. Add sidebar item in `app/admin/layout.tsx`

### Update Sidebar Items
Edit `app/admin/layout.tsx`, modify the `sidebarItems` array:
```typescript
const sidebarItems = [
  {
    label: 'Your Module',
    icon: Icon,
    href: '/admin/module',
  },
  // ...
];
```

---

## 🔐 Security Notes

- All admin routes are protected via middleware
- Sessions expire after 7 days
- Use strong SESSION_SECRET
- Enable HTTPS in production
- Validate all inputs server-side

---

## 📊 Database Structure

### Key Models
- **User**: Admin users with roles
- **Product**: Products with categories
- **Order**: Customer orders
- **Payment**: Payment tracking
- **FranchiseApplication**: Franchise applications
- **FranchisePartner**: Franchise locations
- **Customer**: Customer profiles
- **ContentBlock**: Website content
- **SiteSettings**: Site configuration

### Relationships
```
User → FranchiseApplication → Payment
User → Order → OrderItem → Product
User → CustomerProfile
FranchiseApplication → FranchiseDocument
```

---

## ❌ Troubleshooting

### Admin page shows 404
- Verify middleware.ts exists
- Check session cookie name matches
- Ensure routes exist in correct folders

### Database connection error
- Check DATABASE_URL format
- Verify PostgreSQL is running
- Run `npm run db:start`

### Seed script fails
- Run `npm run prisma:generate` first
- Check database connection
- Verify schema is up to date

### Styles not loading
- Clear `.next` folder
- Run `npm run dev` again
- Check Tailwind CSS config

---

## 📚 Documentation

Detailed guides:
- **[ADMIN_SETUP.md](./ADMIN_SETUP.md)** - Complete setup guide
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Full feature list

---

## 🎯 Next Steps

1. ✅ Install and setup
2. ✅ Run migrations
3. ✅ Start dev server
4. ✅ Explore admin dashboard
5. ✅ Customize as needed
6. ✅ Deploy to production

---

## 📞 Help

For detailed help:
1. Check inline code comments
2. Review ADMIN_SETUP.md
3. Look at existing components for patterns
4. Check Prisma models in schema.prisma

---

**Happy building! 🚀**
