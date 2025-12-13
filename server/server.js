// IMPORTANT: Import instrument.js at the very top
import  './config/instrument.js';
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/db.js';
import * as Sentry from "@sentry/node";
import { clerkWebHooks } from './controllers/webhooks.js';
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> be47279 (Initial commit)
import companyRoutes from './routes/companyRoutes.js'
import connectCloudinary from './config/cloudinary.js';
import jobRoutes from './routes/jobRoutes.js'
import userRoutes from './routes/userRoutes.js'
<<<<<<< HEAD
<<<<<<< HEAD
import {clerkMiddleware} from '@clerk/express'
=======
>>>>>>> 336f526 (First Commit)
=======
//import {clerkMiddleware} from '@clerk/express'
>>>>>>> be47279 (Initial commit)
=======
import {clerkMiddleware} from '@clerk/express'
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)

// Initialize Express
const app = express();

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> be47279 (Initial commit)
// Connect to database
await connectDB();
await connectCloudinary();

<<<<<<< HEAD
// Middlewares
app.use(cors());
app.use(express.json());
app.use(clerkMiddleware())
=======
=======
>>>>>>> be47279 (Initial commit)
// Middlewares
app.use(cors());
app.use(express.json());
app.use(clerkMiddleware())

<<<<<<< HEAD

// Connect to database
await connectDB();

>>>>>>> 336f526 (First Commit)

=======
>>>>>>> be47279 (Initial commit)
// Routes
app.get('/', (req, res) => res.send("API Working"));
app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});
app.post('/webhooks',clerkWebHooks)
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> be47279 (Initial commit)
app.use('/api/company',companyRoutes)
app.use('/api/jobs',jobRoutes)
app.use('/api/users',userRoutes)

// Register Sentry error handler (AFTER routes, only in production)
<<<<<<< HEAD


// Optional final fallback error handler
app.use((err, req, res, next) => {
  console.error(err); // log locally
  res.status(500).send("Something went wrong");
});

// Port
const PORT = process.env.PORT || 5000;
Sentry.setupExpressErrorHandler(app);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
=======
=======
>>>>>>> be47279 (Initial commit)


// Optional final fallback error handler
app.use((err, req, res, next) => {
  console.error(err); // log locally
  res.status(500).send("Something went wrong");
});

// Port
const PORT = process.env.PORT || 5000;
Sentry.setupExpressErrorHandler(app);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
<<<<<<< HEAD
});
>>>>>>> 336f526 (First Commit)
=======
});
>>>>>>> be47279 (Initial commit)
