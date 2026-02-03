// /server/server.js
require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, '../public'))); // Serve frontend files
app.use(express.json());
app.use(cors());

// Email Transporter Setup
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Route: Handle Form Submission
app.post('/send-form', (req, res) => {
    const { name, mobile, email, service, message } = req.body;

    const mailOptions = {
        from: `"${name}" <${email}>`, // Sender address
        to: process.env.EMAIL_USER, // Receiver (Your business email)
        subject: `New Inquiry: ${service} - NORIXEL`,
        text: `
            New Service Inquiry Received:
            
            Name: ${name}
            Mobile: ${mobile}
            Email: ${email}
            Service Required: ${service}
            
            Message:
            ${message}
        `
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log(error);
            return res.status(500).json({ success: false, message: 'Server Error: Could not send email.' });
        }
        console.log('Email sent: ' + info.response);
        return res.status(200).json({ success: true, message: 'Message sent successfully!' });
    });
});

// Serve Index HTML for root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});