//importing express module
const express = require('express');
const dotenv = require('dotenv'); 
const mongoose =  require ('mongoose');



dotenv.config();

// Routes
const workoutRoutes = require('./routes/workout.js');
const userRoutes = require('./routes/user.js')

//Express app initialization
const app = express();

// PORT num
const PORT = process.env.PORT;

app.get('/test', (req, res) => {
  res.send("TEST WORKING");
});


// Middleware to parse JSON requests
app.use(express.json());
app.use((req, res, next) => {
  console.log(req.path , req.method);
  next();
});

// Routes (http://localhost:4000/)
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the APPln' });
});



app.use('/api/workouts/', workoutRoutes);
app.use('/api/user/', userRoutes);

// Connect to MongoDB
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     app.listen(PORT, () => {
//         console.log(`Server is running on http://localhost:${PORT} & MongoDB connected`);
//     });
//   })
//   .catch((error) => {
//     console.log(error);
//   });

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => console.log("Mongo error:", err));


// listening to server
