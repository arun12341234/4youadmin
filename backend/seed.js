require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin');
const Plan = require('./models/Plan');
const User = require('./models/User');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ MongoDB Connected for seeding');
    } catch (error) {
        console.error('❌ Error connecting to MongoDB:', error.message);
        process.exit(1);
    }
};

const seedData = async () => {
    try {
        // Clear existing data
        await Admin.deleteMany({});
        await Plan.deleteMany({});
        await User.deleteMany({});

        console.log('🗑️  Cleared existing data');

        // Create default admin
        const admin = await Admin.create({
            email: 'admin@4you.com',
            password: 'password123',
        });
        console.log('👤 Admin created:', admin.email);

        // Create plans
        const plans = await Plan.insertMany([
            {
                name: 'Basic Blast',
                price: 499,
                speed: '50 Mbps',
                data_limit: '200 GB',
                commitment: '1 Month',
            },
            {
                name: 'Standard Surge',
                price: 999,
                speed: '100 Mbps',
                data_limit: 'Unlimited',
                commitment: '3 Months',
            },
            {
                name: 'Premium Power',
                price: 1499,
                speed: '300 Mbps',
                data_limit: 'Unlimited',
                commitment: '6 Months',
            },
        ]);
        console.log('📦 Plans created:', plans.length);

        // Helper function to get due date
        const getDueDate = (daysOffset) => {
            const d = new Date();
            d.setDate(d.getDate() + daysOffset);
            return d.toISOString().split('T')[0];
        };

        // Create sample users
        const users = await User.insertMany([
            {
                cs_id: 'CS_P001',
                name: 'Priya Sharma',
                phone: '9876543210',
                email: 'priya@sharma.com',
                user_password: 'priaP',
                address: '12-B, Indiranagar, Bangalore',
                broadband_plan_id: plans[1]._id,
                payment_status: 'Verified - API',
                status: 'Active',
                document_url: 'https://placehold.co/600x400/007bff/ffffff?text=Priya+Contract',
                oldPendingAmount: 0,
                payment_due_date: 'Paid',
            },
            {
                cs_id: 'CS_A002',
                name: 'Amit Singh',
                phone: '9900112233',
                email: 'amit@singh.in',
                user_password: 'amits',
                address: 'Flat 502, DLF Towers, Gurgaon',
                broadband_plan_id: plans[2]._id,
                payment_status: 'Pending',
                status: 'Suspended',
                document_url: null,
                oldPendingAmount: 1500,
                payment_due_date: getDueDate(-5),
            },
            {
                cs_id: 'CS_S003',
                name: 'Sunita Rao',
                phone: '8787878787',
                email: 'sunita@rao.org',
                user_password: 'sunitaR',
                address: 'Old Market Road, Pune',
                broadband_plan_id: plans[0]._id,
                payment_status: 'Verified - Manual',
                status: 'Active',
                document_url: 'https://placehold.co/600x400/28a745/ffffff?text=Sunita+ID',
                oldPendingAmount: 500,
                payment_due_date: 'Paid',
            },
            {
                cs_id: 'CS_R004',
                name: 'Rajesh Kumar',
                phone: '7000100020',
                email: 'rajesh@kumar.net',
                user_password: 'rajeshK',
                address: 'New Town Complex, Kolkata',
                broadband_plan_id: plans[1]._id,
                payment_status: 'Pending',
                status: 'Active',
                document_url: 'https://placehold.co/600x400/dc3545/ffffff?text=Rajesh+Proof',
                oldPendingAmount: 0,
                payment_due_date: getDueDate(18),
            },
            {
                cs_id: 'CS_G005',
                name: 'Gaurav Das',
                phone: '9123456789',
                email: 'gaurav@das.co',
                user_password: 'gauraD',
                address: 'Lane 9, HSR Layout, Bangalore',
                broadband_plan_id: plans[0]._id,
                payment_status: 'Verified - API',
                status: 'Active',
                document_url: 'https://placehold.co/600x400/ffc107/000000?text=Gaurav+Doc',
                oldPendingAmount: 0,
                payment_due_date: 'Paid',
            },
            {
                cs_id: 'CS_N006',
                name: 'Neha Gupta',
                phone: '8111223344',
                email: 'neha@gupta.biz',
                user_password: 'nehaG',
                address: 'Vasant Vihar, Delhi',
                broadband_plan_id: plans[2]._id,
                payment_status: 'Verified - Manual',
                status: 'Active',
                document_url: 'https://placehold.co/600x400/17a2b8/ffffff?text=Neha+Agreement',
                oldPendingAmount: 2000,
                payment_due_date: 'Paid',
            },
            {
                cs_id: 'CS_V007',
                name: 'Vikas Patel',
                phone: '9000122334',
                email: 'vikas@patel.co',
                user_password: 'vikasP',
                address: 'MG Road, Chennai',
                broadband_plan_id: plans[0]._id,
                payment_status: 'Pending',
                status: 'Active',
                document_url: null,
                oldPendingAmount: 100,
                payment_due_date: getDueDate(-5),
            },
        ]);
        console.log('👥 Users created:', users.length);

        console.log('\n✅ Database seeded successfully!');
        console.log('\n📝 Default credentials:');
        console.log('   Email: admin@4you.com');
        console.log('   Password: password123\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

connectDB().then(() => seedData());
