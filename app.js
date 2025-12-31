require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');

const CookieParser = require('cookie-parser')

const userRoute = require('./routes/user');
const blogRoute = require('./routes/blog');
const Blog =require('./models/blog')



const cookieParser = require('cookie-parser');
const { checkForAuthenticationCookie } = require('./views/partials/middlewares/authentication');


const app = express();

const port = process.env.PORT || 8000;

mongoose.connect(process.env.MONGO_URL).then(() => {
  console.log('Connected to MongoDB');
});

app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie('token'))
app.use(express.static(path.resolve('./public/images')));
app.use(express.static(path.resolve('public')));

app.get('/', async (req, res) => {
  const allBlogs = await Blog.find({});
  res.render('home', { 
    user: req.user,
    blogs: allBlogs,
  });
});

app.use('/user', userRoute);
app.use('/blog', blogRoute);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});