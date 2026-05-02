import bcryptjs from 'bcryptjs';
import sequelize from './src/config/database.js';
import User from './src/models/User.js';

const seedAdmin = async () => {
  try {
    const hashedPassword = await bcryptjs.hash('admin123', 10);
    
    const user = await User.create({
      username: 'admin',
      email: 'admin@pharmacy.com',
      passwordHash: hashedPassword,
      fullName: 'Admin User',
      role: 'admin',
      isActive: true
    });
    
    console.log('Admin user created successfully:');
    console.log(`Email: ${user.email}`);
    console.log(`Username: ${user.username}`);
    console.log(`Role: ${user.role}`);
    
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin user:', error.message);
    await sequelize.close();
    process.exit(1);
  }
};

seedAdmin();
