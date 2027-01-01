const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const morgan = require('morgan');
const session = require('express-session');

const isSignedIn = require('./middleware/is-signed-in.js');
const passUserToView = require('./middleware/pass-user-to-view.js');

const authController = require('./controllers/auth.js');
const bookingsCtrl = require('./controllers/bookings.js');

const app = express();
const port = process.env.PORT ? process.env.PORT : 3000;

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.use(express.urlencoded({ extended: false }));
app.use(methodOverride('_method'));
app.use(morgan('dev'));
app.use(express.static('public'));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  })
);

app.use(passUserToView);

// Home and auth
app.get('/', authController.home);
app.get('/auth/signup', authController.showSignUpForm);
app.post('/auth/signup', authController.signUp);
app.get('/auth/signin', authController.showSignInForm);
app.post('/auth/signin', authController.signIn);
app.get('/auth/signout', authController.signOut);
app.get('/dashboard', isSignedIn, authController.showDashboard);

// Bookings
app.get('/bookings', bookingsCtrl.index);
app.get('/bookings/new', isSignedIn, bookingsCtrl.showNewForm);
app.post('/bookings', isSignedIn, bookingsCtrl.create);
app.get('/bookings/:bookingId', bookingsCtrl.show);
app.get('/bookings/:bookingId/edit', isSignedIn, bookingsCtrl.edit);
app.put('/bookings/:bookingId', isSignedIn, bookingsCtrl.update);
app.delete('/bookings/:bookingId', isSignedIn, bookingsCtrl.deleteBooking);
app.post('/bookings/:bookingId/comments', isSignedIn, bookingsCtrl.createComment);

app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
});