// const express = require('express');
import express from 'express'; // Same thing
const __dirname = import.meta.dirname;

const app = express();
app.use(express.static('public'));

// ----------------------------------------------------------
// home
app.get('/homePage', (req, res) =>{
    res.sendFile(__dirname + '/pages/home.html')
});


// admin
app.get('/adminPage', (req, res) =>{
    res.sendFile(__dirname + '/pages/admin.html')
});

// student
app.get('/studentPage', (req, res) =>{
    res.sendFile(__dirname + '/pages/student.html')
});

// ----------------------------------------------------------
app.get('/admin', (req, res) =>{
    const adminId = req.query.id;
    const adminName = req.query.name
    if (adminId ) {
        res.send (`<html><body><h1>admin ${username}'s Id is: ${adminId}</h1></body></html>`)
    } else res.status(400).send('admin ID is required');
})

// API Routes

// Admin Route
app.get('/getAdmin', (req, res) => {
    const response = {
        AdminId: req.query.AdminId,
        firstName: req.query.firstName,
        lastName: req.query.lastName,
        department: req.query.department
    }

    console.log("Response is: ", response);
    res.end(`Receive Data: ${JSON.stringify(response)}`);
})

// Student Route
app.get('/getStudent', (req, res) => {
    const response = {
        firstName: req.query.firstName,
        lastName: req.query.lastName,
        studentId: req.query.studentId,
        section: req.query.section
    };

    console.log("Student Response: ", response);
    res.end(`Received Student Data: ${JSON.stringify(response)}`);
});




const server = app.listen(5000, () => {
    const host = server.address().address;
    const port = server.address().port;
    /* console.log("Server running at http://%s:%s", host, port);
    console.log("Server running at http://" +host+":"+port); */
    console.log(`Server running at http://${host}:${port}`); // same thing
})