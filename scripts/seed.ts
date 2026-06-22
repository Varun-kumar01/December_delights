import prisma from '@/lib/prisma';
import { Decimal } from '@prisma/client/runtime/library';

async function seedDatabase() {
  console.log('🌱 Starting database seed...');

  try {
    // Create admin users
    console.log('👤 Creating admin users...');
    const adminUser = await prisma.user.upsert({
      where: { email: 'admin@decemberdelights.com' },
      update: {},
      create: {
        fullName: 'Admin User',
        email: 'admin@decemberdelights.com',
        mobile: '+91-9876543210',
        passwordHash: '$2b$10$...', // Hash your password
        role: 'SUPER_ADMIN',
      },
    });

    const franchiseManager = await prisma.user.upsert({
      where: { email: 'manager@decemberdelights.com' },
      update: {},
      create: {
        fullName: 'Franchise Manager',
        email: 'manager@decemberdelights.com',
        mobile: '+91-9876543211',
        passwordHash: '$2b$10$...', // Hash your password
        role: 'FRANCHISE_MANAGER',
      },
    });

    // Create products
    console.log('🛍️  Creating products...');
    const products = await Promise.all([
      prisma.product.upsert({
        where: { sku: 'COFFEE-001' },
        update: {},
        create: {
          name: 'Premium Arabica Beans',
          description: 'High-quality arabica coffee beans from Ethiopia',
          category: 'COFFEE',
          price: new Decimal('599.99'),
          sku: 'COFFEE-001',
          stock: 500,
          isAvailable: true,
        },
      }),
      prisma.product.upsert({
        where: { sku: 'COFFEE-002' },
        update: {},
        create: {
          name: 'Robusta Blend',
          description: 'Strong robusta blend for espresso lovers',
          category: 'COFFEE',
          price: new Decimal('449.99'),
          sku: 'COFFEE-002',
          stock: 300,
          isAvailable: true,
        },
      }),
      prisma.product.upsert({
        where: { sku: 'EQUIP-001' },
        update: {},
        create: {
          name: 'Espresso Machine Pro',
          description: 'Professional-grade espresso machine',
          category: 'EQUIPMENT',
          price: new Decimal('24999.99'),
          sku: 'EQUIP-001',
          stock: 20,
          isAvailable: true,
        },
      }),
      prisma.product.upsert({
        where: { sku: 'ACC-001' },
        update: {},
        create: {
          name: 'Coffee Grinder',
          description: 'Burr grinder for consistent grinding',
          category: 'ACCESSORIES',
          price: new Decimal('3999.99'),
          sku: 'ACC-001',
          stock: 100,
          isAvailable: true,
        },
      }),
    ]);

    console.log(`✅ Created ${products.length} products`);

    // Create franchise partners
    console.log('🏪 Creating franchise partners...');
    await Promise.all([
      prisma.franchisePartner.upsert({
        where: { email: 'delhi@decemberdelights.com' },
        update: {},
        create: {
          ownerName: 'Raj Kumar',
          email: 'delhi@decemberdelights.com',
          mobile: '+91-9876543212',
          branchLocation: 'Delhi Mall - Main Branch',
          city: 'Delhi',
          state: 'Delhi',
          monthlySales: new Decimal('150000'),
          revenue: new Decimal('450000'),
          isActive: true,
        },
      }),
      prisma.franchisePartner.upsert({
        where: { email: 'mumbai@decemberdelights.com' },
        update: {},
        create: {
          ownerName: 'Priya Sharma',
          email: 'mumbai@decemberdelights.com',
          mobile: '+91-9876543213',
          branchLocation: 'Mumbai Central',
          city: 'Mumbai',
          state: 'Maharashtra',
          monthlySales: new Decimal('200000'),
          revenue: new Decimal('600000'),
          isActive: true,
        },
      }),
    ]);

    console.log('✅ Created franchise partners');

    // Create content blocks
    console.log('📝 Creating content blocks...');
    await Promise.all([
      prisma.contentBlock.upsert({
        where: { type: 'HERO' },
        update: {},
        create: {
          type: 'HERO',
          title: 'Welcome to December Delights',
          content: 'Experience the finest coffee and premium franchise opportunities',
          order: 1,
          isPublished: true,
        },
      }),
      prisma.contentBlock.upsert({
        where: { type: 'ABOUT_US' },
        update: {},
        create: {
          type: 'ABOUT_US',
          title: 'About December Delights',
          content: 'We are a leading coffee brand offering premium quality beans and franchise opportunities across India.',
          order: 2,
          isPublished: true,
        },
      }),
      prisma.contentBlock.upsert({
        where: { type: 'CONTACT_INFO' },
        update: {},
        create: {
          type: 'CONTACT_INFO',
          title: 'Contact Us',
          content: 'Email: info@decemberdelights.com\nPhone: +91-1234567890\nAddress: Coffee House, India',
          order: 3,
          isPublished: true,
        },
      }),
    ]);

    console.log('✅ Created content blocks');

    // Create site settings
    console.log('⚙️  Creating site settings...');
    await prisma.siteSettings.upsert({
      where: { id: 'default' },
      update: {},
      create: {
        id: 'default',
        siteName: 'December Delights',
        contactEmail: 'info@decemberdelights.com',
        contactPhone: '+91-1234567890',
        logoUrl: 'https://example.com/logo.png',
        siteUrl: 'https://decemberdelights.com',
        maintenanceMode: false,
      },
    });

    console.log('✅ Created site settings');

    console.log('🎉 Database seed completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seedDatabase();
