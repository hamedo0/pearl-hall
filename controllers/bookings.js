const Booking = require('../models/booking');

const index = async (req, res) => {
  const selectedDate = req.query.date || '';
  const query = {};

  if (selectedDate) {
    const start = new Date(selectedDate);
    const end = new Date(selectedDate);
    end.setDate(end.getDate() + 1);
    query.eventDate = { $gte: start, $lt: end };
  }

  const allBookings = await Booking.find(query)
    .populate('owner', 'username')
    .sort({ eventDate: 1 });

  const isBooked = selectedDate
    ? allBookings.some((b) => b.status !== 'Cancelled')
    : false;

  res.render('bookings/index.ejs', {
    bookings: allBookings,
    selectedDate,
    isBooked,
  });
};

const showNewForm = (req, res) => {
  res.render('bookings/new.ejs');
};

const create = async (req, res) => {
  req.body.owner = req.session.user._id;
  req.body.status = 'Pending';
  req.body.isPrivate = req.body.isPrivate === 'on';
  await Booking.create(req.body);
  res.redirect('/bookings');
};

const show = async (req, res) => {
  const foundBooking = await Booking.findById(req.params.bookingId)
    .populate('owner', 'username')
    .populate('comments.author', 'username');

  if (!foundBooking) {
    return res.render('error.ejs', { message: 'Booking not found.' });
  }

  const isOwner =
    req.session.user && foundBooking.owner._id.equals(req.session.user._id);

  if (foundBooking.isPrivate && !isOwner) {
    return res.render('error.ejs', { message: 'This booking is private.' });
  }

  res.render('bookings/show.ejs', {
    booking: foundBooking,
    isOwner,
  });
};

const edit = async (req, res) => {
  const foundBooking = await Booking.findById(req.params.bookingId);
  if (!foundBooking) {
    return res.render('error.ejs', { message: 'Booking not found.' });
  }
  if (!foundBooking.owner.equals(req.session.user._id)) {
    return res.render('error.ejs', { message: 'Only the owner can do this.' });
  }
  res.render('bookings/edit.ejs', { booking: foundBooking });
};

const update = async (req, res) => {
  const foundBooking = await Booking.findById(req.params.bookingId);
  if (!foundBooking) {
    return res.render('error.ejs', { message: 'Booking not found.' });
  }
  if (!foundBooking.owner.equals(req.session.user._id)) {
    return res.render('error.ejs', { message: 'Only the owner can do this.' });
  }

  req.body.isPrivate = req.body.isPrivate === 'on';
  await Booking.findByIdAndUpdate(req.params.bookingId, req.body);
  res.redirect(`/bookings/${req.params.bookingId}`);
};

const deleteBooking = async (req, res) => {
  const foundBooking = await Booking.findById(req.params.bookingId);
  if (!foundBooking) {
    return res.render('error.ejs', { message: 'Booking not found.' });
  }
  if (!foundBooking.owner.equals(req.session.user._id)) {
    return res.render('error.ejs', { message: 'Only the owner can do this.' });
  }

  await Booking.findByIdAndDelete(req.params.bookingId);
  res.redirect('/bookings');
};

const createComment = async (req, res) => {
  const foundBooking = await Booking.findById(req.params.bookingId);
  if (!foundBooking) {
    return res.render('error.ejs', { message: 'Booking not found.' });
  }

  const isOwner = foundBooking.owner.equals(req.session.user._id);
  if (foundBooking.isPrivate && !isOwner) {
    return res.render('error.ejs', { message: 'This booking is private.' });
  }

  const text = req.body.text ? req.body.text.trim() : '';
  if (!text) {
    return res.redirect(`/bookings/${req.params.bookingId}`);
  }

  foundBooking.comments.push({
    text,
    author: req.session.user._id,
  });

  await foundBooking.save();
  res.redirect(`/bookings/${req.params.bookingId}`);
};

module.exports = {
  index,
  showNewForm,
  create,
  show,
  edit,
  update,
  deleteBooking,
  createComment,
};
