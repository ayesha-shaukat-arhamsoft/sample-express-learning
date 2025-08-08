var express = require('express');
var router = express.Router();

const users = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@gmail.com'
  },
  {
    id: 2,
    name: 'Bob',
    email: 'bob@gmail.com'
  },
  {
    id: 3,
    name: 'Sarah',
    email: 'sarah@gmail.com'
  }
]

/* GET users listing. */
router.get('/', function (req, res, next) {
  // res.send('respond with a resource');
  res.render('users', { title: 'Users List', users });
});

/* GET single user. */
router.get('/:userId', function (req, res, next) {
  res.send({ userId: req.params.userId, name: 'User Name', email: "random@email.com" });
});

/* POST single user. */
router.post('/add', function (req, res, next) {
  const payload = req.body;
  const queryParam = req.query;

  // const { body: payload } = req; // equivalent to the above line - object destructuring

  const { name, email } = payload;
  // const { body: { name, email } } = req; // equivalent to the above line - object destructuring
  // req.body.name and req.body.email are also valid

  res.json({
    message: 'User added successfully',
    user: {
      id: Math.random().toString(36).substring(7), // generate a random ID
      name,
      email,
      queryParam
    }
  });
});

module.exports = router;
