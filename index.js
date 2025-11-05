require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const fs = require('fs');
const path = require('path');
const configureDB = require('./config/db');
const employeesCntlr = require('./app/controllers/employees-cntlr')
const authenticateUser= require('./app/middlewares/authenticate');
const app = express();
const port = process.env.PORT ||5000;
app.use(express.json()); //application + inbuilt middleware
configureDB();

app.use(cors()); //application + 3rd party middleware

app.use(morgan('tiny')); //application + 3rd party middleware

app.use((req,res,next) => {
  console.log(`${req.method}-${req.url}-${req.ip}-${new Date()}`);
  next();
})


// log all requests to access.log
app.use(morgan('common', {
  stream: fs.createWriteStream(path.join(__dirname, 'access.log'), { flags: 'a' })
}))


// retrieve all employees
app.get('/api/employees',employeesCntlr.list);

// rerieve a single employee
app.get('/api/employee/:empId', employeesCntlr.show);

// create a single employee
app.post('/api/employee',authenticateUser,employeesCntlr.create);


// update the employee
app.put('/api/employee/:empId',authenticateUser, employeesCntlr.update);

// delete the employee
app.delete('/api/employee/:empId',authenticateUser,employeesCntlr.remove);

app.listen(port, () => {
    console.log(`ems server is running on port  ${port}`);
});
