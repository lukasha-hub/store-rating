const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./db');
const User = require('./models/User');
const Store = require('./models/Store');
const Rating = require('./models/Rating');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const storeRoutes = require('./routes/stores');
const ratingRoutes = require('./routes/ratings');
const adminRoutes = require('./routes/admin');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('DB connected');
    await sequelize.sync({ alter: true });
    console.log('DB synced');
    // create default admin if not exists
    const bcrypt = require('bcrypt');
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const { Op } = require('sequelize');
    const UserModel = require('./models/User');
    let admin = await UserModel.findOne({ where: { email: adminEmail }});
    if (!admin) {
      const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123', 10);
      await UserModel.create({ name: 'System Admin', email: adminEmail, password: hash, role: 'admin', address: 'Headquarters' });
      console.log('Default admin created:', adminEmail);
    }
    app.listen(PORT, ()=> console.log('Server listening on', PORT));
  } catch (err) {
    console.error(err);
  }
})();
