# MEN Project Kickoff: Idea & Data Brainstorming

## Introduction

It's almost time to build your own full-stack application!

Before we start coding, let's spend some time thinking about what we want to build, who will use it, and what information our application needs to store.

This is a brainstorming exercise. Your answers do not need to be perfect, and you can change your mind during our project planning session.

## Project Requirements

Your application must:

- Use the MEN stack (MongoDB, Express and Node.js) with EJS.
- Start with our `men-auth-template`.
- Include a total of three schemas, including the existing User schema. One of your additional schemas may be embedded.
- Have a relationship between at least one of your additional schemas and the User schema.
- Include full CRUD functionality for at least one of your additional models.
- Perform at least one meaningful database operation involving your other schema. If it is embedded, you can save or read it through its parent model.
- Use the `isSignedIn` middleware to protect routes that require authentication.
- Have a styled, consistent visual theme.

You do not need to write any application code for this exercise.

## 1. Brainstorm Project Ideas

- Idea 1: Pearl Hall Booking System (reserve a date and time slot for a single event hall)
- Idea 2: Study Planner (courses and study sessions)
- Idea 3: Equipment Checkout Tracker (items and return logs)

## 2. Choose a Project

**What is your application about?**

Pearl Hall is a booking web app for a single wedding and event hall where users can browse reserved dates and time slots, request a booking for their event, manage their own reservations, and leave follow-up notes.

**Who would use your application?**

Families, couples, and event organizers in Bahrain looking to book the hall for weddings, engagements, or gatherings.

**What problem does your application solve, or what does it help users accomplish?**

It keeps event dates, time slots, guest counts, and coordination notes in one clear place instead of scattered messages.

**What are three things users should be able to do in your application?**

- View existing bookings and check reserved dates/time slots.
- Create, edit, and delete their own hall bookings.
- Add comments or coordination notes on a booking.

## 3. Brainstorm Your Data

### Your First Additional Schema

**What details do you need to store?**

- eventTitle — String (required, e.g., Ahmed's Wedding)
- eventDate — Date (required)
- timeSlot — String with enum (`Morning`, `Evening`, `Full Day`)
- guestCount — Number (required)
- status — String with enum (`Pending`, `Confirmed`, `Cancelled`)
- owner — ObjectId (reference to User)
- comments — Array of embedded Comment subdocuments

### Your Second Additional Schema

**What details do you need to store?**

- text — String (required)
- author — ObjectId (reference to User)
- createdAt — Date

## 4. Think About Your User Schema

**What additional information, if any, would you like to store about your users? (Put NONE if you don't want to change the User schema at all)**

- NONE (keep `username` and `password` from `men-auth-template` for MVP)

### User Roles (Optional)

**Would your application benefit from different user roles?**

Not for MVP. Standard authenticated users with `owner` checks keep permissions simple and clear.

**If yes, what would those roles be, and what could each role do?**

In a future version, a hall manager role could confirm or cancel bookings.

## 5. Think About Relationships

**Which of your schemas will be related to the User schema?**

Both `Booking` (via `owner`) and `Comment` (embedded inside `Booking`, with `author` referencing `User`).

**Describe the relationship in a sentence.**

Each hall booking belongs to the user who created it, and each embedded comment records the user who wrote it.

## 6. Think About Functionality and Permissions

**Which model will have full CRUD functionality?**

`Booking` (Create, Read, Update, Delete).

**What actions should require a user to be signed in?**

- Creating a booking
- Editing or deleting your own booking
- Posting a comment on a booking
- Viewing the dashboard

Guests can browse bookings and view booking details without signing in.

## 7. Choose a Visual Theme

**Which style would suit your application?**

Clean, welcoming, and easy to scan (similar to Open House / Service Desk).

**What colors would you like to use?**

Warm ivory/off-white background, deep plum or slate text, muted gold/teal accents, and accessible contrast (WCAG AA).

**Are there any websites or applications that inspire you?**

Open House and Service Desk layouts from class.

## 8. Explore Stretch Goals

**Are there any additional features or APIs you would be interested in exploring?**

- Double-booking prevention for the same date and time slot
- Filter bookings by date or status

**How would these features benefit your application's users?**

They reduce scheduling conflicts and make it faster to find open event dates.

## 9. Start Thinking About User Stories

1. As a user, I want to create a hall booking with a date and time slot so that I can reserve my event.
2. As a booking owner, I want to edit or delete my booking so that I can update details or cancel plans.
3. As a signed-in user, I want to add a comment to a booking so that I can coordinate setup notes.
