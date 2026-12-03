
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User, Employee } from './models.js';

dotenv.config();

try {
  await mongoose.connect(process.env.MONGO_URI);

  // Check whether Alex Morgan already exists
  let adminEmployee = await Employee.findOne({
    email: 'admin@example.com'
  });

  // Create employee record only if missing
  if (!adminEmployee) {
    adminEmployee = await Employee.create({
      name: 'Alex Morgan',
      email: 'admin@example.com',
      department: 'Operations',
      designation: 'Administrator',
      status: 'Active'
    });
    console.log('Admin employee created');
  }

  // Check whether Admin user already exists
  let adminUser = await User.findOne({
    email: 'admin@example.com'
  });

  // Create Admin account only if missing
  if (!adminUser) {
    const hashedPassword = await bcrypt.hash('Admin123!', 12);

    await User.create({
      name: 'Alex Morgan',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'Admin',
      employee: adminEmployee._id
    });

    console.log('Admin account created successfully');
  } else {
    console.log('Admin account already exists; no changes made');
  }

  console.log('Admin restoration completed');
} catch (error) {
  console.error('Admin restoration failed:', error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}

