const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const dotenv = require('dotenv');
const db = require('./database/db');

// Routes
const authRoutes = require('./routes/authRoutes');
const complaintRouter = require('./routes/complaint.routes');
const usersRouter = require('./routes/user.routes');
const protectedRoutes = require('./routes/CheckRoute');
const startSessionCleanup = require('./utils/sessionCleanup');
const commentRoutes = require('./routes/comment.routes');




dotenv.config();
const app = express();


// Middleware
app.use(express.json());
app.use(bodyParser.json());



app.use(session({
    secret: process.env.SESSION_SECRET || 'supersecret',
    resave: false,
    saveUninitialized: false
}));


// Register routes
app.use('/auth', authRoutes);
app.use('/users', usersRouter);
app.use('/complaints', complaintRouter);
app.use('/secure', protectedRoutes);
app.use('/comments', commentRoutes);


// Database Sync
db.sync()
    .then(() => {
        console.log("✅ Database synced");
    })
    .catch((err) => {
        console.error("❌ Database sync failed:", err);
    });



//session cleanup
startSessionCleanup();




// Start server
const port = process.env.PORT || 4000;
app.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
});
