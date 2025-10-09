import dotenv from 'dotenv';
import connectDB from '../config/database.js';
import Project from '../models/Project.model.js';

// Load environment variables
dotenv.config();

// Sample project data
const sampleProjects = [
  {
    title: 'POS Machine System',
    description: 'A modern Point of Sale system with advanced features for retail businesses. This comprehensive solution includes hardware integration, inventory management, and real-time sales analytics.',
    features: [
      'Touch screen interface with intuitive design',
      'Real-time inventory management',
      'Comprehensive sales reporting and analytics',
      'Customer relationship management',
      'Thermal receipt printing',
      'Multiple payment methods (Cash, Card, Digital wallets)',
      'Barcode scanning support',
      'Multi-user access with role-based permissions',
      'Cloud backup and synchronization',
      'Offline mode capability'
    ],
    technologies: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Hardware Integration',
      'Electron',
      'Tailwind CSS',
      'REST API'
    ],
    images: [
      '/images/pos-main.jpg',
      '/images/pos-interface.jpg',
      '/images/pos-hardware.jpg',
      '/images/pos-dashboard.jpg'
    ],
    status: 'completed',
    category: 'pos',
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-03-20'),
    isPublished: true
  }
];

/**
 * Seed the database with sample data
 */
const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();

    // Clear existing projects
    console.log('🗑️  Clearing existing projects...');
    await Project.deleteMany({});

    // Insert sample projects
    console.log('🌱 Seeding database with sample projects...');
    const projects = await Project.insertMany(sampleProjects);

    console.log(`✅ Successfully seeded ${projects.length} project(s)`);
    console.log('\nSeeded Projects:');
    projects.forEach((project, index) => {
      console.log(`${index + 1}. ${project.title} (ID: ${project._id})`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();

