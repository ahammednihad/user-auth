const express = require(`express`);
const mongoose = require('mongoose');
const app = express();
const port = 4040;
app.use(express.json());

async function configureDB(){
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/ems-july25');
        console.log('connected to db');
    } catch(err){
        console.log('error connecting to db', err);
    }
}
configureDB();

// create Schema first
const employeeSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName : {
        type: String,
        required: true
    },
    firstName: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    mobile: {
        type: String,
        required: true
    }
})

//create model

const Employee = mongoose.model('Employee', employeeSchema);// with schema

const emp = new Employee();
emp.firstName = "Adam";
emp.lastName = "Smith";
emp.username = "AdamS";
emp.email = "adamsmith@gmail.com";
emp.mobile = 987654321;

emp.save();

// all employee details
app.get('/api/employees', async (req, res) =>{
    try {
        const employees = await Employee.find();
        res.json(employees);
    } catch(err){
        res.status(500).json({error: 'Something went wrong !!!'});
    }
});

//create a new employee
app.post('/api/employees', async (req, res) => {
    const body = req.body;
    try {
        const emp = new Employee(body);
        await emp.save();
        res.status(201).json(emp);
    } catch(err){
        console.log(err);
        res.status(400).json(err);
    }
})

//retrieve a single employee
app.get('/api/employees/:empId', async (req, res) => {
    const {empId} = req.params;
    try{
        const employee = await Employee.findById(empId);
        if(!employee){
            return res.status(404).json({});
        }
        res.json(employee);
    } catch(err){
        console.log(err);
        res.status(500).json({error : 'Something went wrong!!!'});
    }
});

//update the employee
app.put('/api/employees/:empId', async (req, res) => {
    const empId = req.params.empId;
    const body = req.body;
    try{
        const emp = await Employee.findByIdAndUpdate(empId, body, {new: true});
        if(!emp){
            return res.status(404).json({});
        }
        res.json(emp);
    } catch(err) {
        console.log(err);
        res.status(500).json({error: 'Something went wrong!!!'});
    }
});

//delete employee
app.delete('/api/employees/:empId',async (req, res) => {
    const empId = req.params.empId;
    try {
        const emp = await Employee.findByIdAndDelete(empId);
        if(!emp){
            res.status(404).json({});
        }
        res.json(emp);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Something went wrong !!!'});
    }
});

app.listen(port, () => {
    console.log('EMS server is running on port ', port);
});
