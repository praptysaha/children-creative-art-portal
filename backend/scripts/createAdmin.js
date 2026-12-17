
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const readline = require('readline');
const User = require('../models/user');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const ask = (question) => {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
};

const createAdmin = async () => {
  try {
    const parentName = (await ask('Enter admin name: ')).trim();
    const email = (await ask('Enter admin email: '))
      .trim()
      .toLowerCase();
    const password = (await ask('Enter admin password: ')).trim();

    if (!parentName || !email || !password) {
      throw new Error('All fields are required.');
    }

    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters.');
    }

    await mongoose.connect(process.env.MONGO_URI);

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error(
        'This email is already registered. No account was changed.'
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = await User.create({
      parentName,
      email,
      password: hashedPassword,
      role: 'admin'
    });

    console.log('\nAdmin account created successfully!');
    console.log('Admin Name:', admin.parentName);
    console.log('Admin Email:', admin.email);
    console.log('Admin Role:', admin.role);

  } catch (error) {
    console.error('\nAdmin setup failed:', error.message);
    process.exitCode = 1;
  } finally {
    rl.close();
    await mongoose.disconnect().catch(() => {});
  }
};

createAdmin();
