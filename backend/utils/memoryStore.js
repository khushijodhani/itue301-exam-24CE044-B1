const bcrypt = require('bcrypt');

const demoAgentPasswordHash = bcrypt.hashSync('Agent@123', 10);

const customers = [
  {
    _id: 'agent-seed-1',
    name: 'SwiftParcel Agent',
    email: 'agent@swiftparcel.com',
    password: demoAgentPasswordHash,
    phone: '9999999999',
    role: 'agent',
    createdAt: new Date(),
  },
];

const hubs = [
  {
    _id: 'hub-1',
    name: 'Ahmedabad Central Hub',
    city: 'Ahmedabad',
    pincode: '380001',
    isOperational: true,
    createdAt: new Date(),
  },
  {
    _id: 'hub-2',
    name: 'Mumbai West Hub',
    city: 'Mumbai',
    pincode: '400001',
    isOperational: true,
    createdAt: new Date(),
  },
  {
    _id: 'hub-3',
    name: 'Delhi North Hub',
    city: 'Delhi',
    pincode: '110001',
    isOperational: false,
    createdAt: new Date(),
  },
];

const parcels = [];

module.exports = {
  customers,
  hubs,
  parcels,
};
