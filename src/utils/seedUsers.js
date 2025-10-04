import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import User from '../models/User.js';
import Role from '../models/Role.js';

export const seedAdmin = async () => {
    try {
        // Check if admin user already exists
        const adminExists = await User.findOne({ email: 'admin@example.com' });
        if (adminExists) {
            console.log('Admin user already exists');
            return;
        }

        // Get admin role
        const adminRole = await Role.findOne({ name: 'admin' });
        if (!adminRole) {
            console.log('Admin role not found. Please run seedRoles first.');
            return;
        }

        // Create admin user
        const hashedPassword = await bcrypt.hash('Admin@123', 10);
        const adminUser = new User({
            email: 'admin@example.com',
            password: hashedPassword,
            name: 'Admin',
            lastName: 'User',
            phoneNumber: '1234567890',
            birthdate: new Date('1990-01-01'),
            roles: [adminRole._id],
            url_profile: '',
            address: 'Admin Address'
        });

        await adminUser.save();
        console.log('Admin user created successfully');
    } catch (error) {
        console.error('Error seeding admin user:', error);
    }
};