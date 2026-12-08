const bcrypt = require('bcrypt');
const Hub = require('../models/Hub');
const Customer = require('../models/Customer');

const SEED_HUBS = [
  {
    name: 'Ahmedabad Central Hub',
    city: 'Ahmedabad',
    pincode: '380001',
    isOperational: true,
  },
  {
    name: 'Mumbai West Hub',
    city: 'Mumbai',
    pincode: '400001',
    isOperational: true,
  },
  {
    name: 'Bengaluru South Hub',
    city: 'Bengaluru',
    pincode: '560001',
    isOperational: true,
  },
  {
    name: 'Delhi North Hub',
    city: 'Delhi',
    pincode: '110001',
    isOperational: false,
  },
];

async function seedDatabase() {
  const hubCount = await Hub.countDocuments();
  if (hubCount === 0) {
    await Hub.insertMany(SEED_HUBS);
    console.log('Seeded initial hubs (including 1 non-operational hub).');
  }

  const agentEmail = 'agent@swiftparcel.com';
  const existingAgent = await Customer.findOne({ email: agentEmail });
  if (!existingAgent) {
    const passwordHash = await bcrypt.hash('Agent@123', 10);
    await Customer.create({
      name: 'SwiftParcel Agent',
      email: agentEmail,
      password: passwordHash,
      phone: '9999999999',
      role: 'agent',
    });
    console.log('Seeded default agent account (agent@swiftparcel.com).');
  }
}

module.exports = seedDatabase;
