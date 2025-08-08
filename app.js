// const express = require('express');
// const path = require('path');
// const bodyParser = require('body-parser');
// const sendmail = require('./mail');
// const app = express()

// app.use(bodyParser.json());
// app.use(bodyParser.urlencoded({extended:true}))

// app.get('/',(req,res)=>{
//     res.sendFile(path.join(__dirname,'index.html'));
// });

// app.get('*',(req,res)=>{
//     res.sendFile(path.join(__dirname,'index.html'));
// })


// // sendmail post request
// app.post('/sendmail',(req,res)=>{
//     const name = req.body.name;
//     const email = req.body.email;
//     const phone = req.body.phone;
//     const message  = req.body.msg;

//     if(!name || !email || !phone || !message){ // Check if any field is empty or not !!!
//         res.status(200).json({
//             msg : 'Some Fields Are Empty !!!'
//         });
//     }else {   // if not empty
//         if(/^\d{10}$/.test(phone)){ //Check Phone Number if okay

//             if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) // Check if mail address is correct
//             {
//                 const subject = "New Contact Request"
//                 const body = `
//                 <h3>You've got a new contact request</h3>
//                 <h5>Contact Details</h5>
//                 <ul>
//                   <li>Contact Name : ${name}</li>
//                   <li>Contact Phone : ${phone}</li>
//                   <li>Contact E-mail : ${email}</li>
//                   <li>Message : ${message}</li>
//                 </ul>
//               `;
//                 if (sendmail(subject,body)) { //Calling Mail function to send mail
//                     res.status(200).json({
//                         msg : 'Success'
//                     });            
//                 } 


//             }else {  // if mail is not correct
//                 res.status(200).json({
//                     msg : 'Invalid Mail Address !!!'
//                 });
//             }

//         } else {// if phone number is wrong
//             res.status(200).json({
//                 msg : 'Invalid Phone Number !!!'
//             });
//         }
//     }
// });


// const PORT = process.env.PORT || 9000;
// app.listen(PORT,()=>{
//     console.log(`Server is running at port : ${PORT}`);
// });

const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const sendmail = require('./mail'); // Must return a Promise
const app = express();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (CSS, JS, images, etc.)
app.use(express.static(path.join(__dirname)));

// Home route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Send mail POST request
app.post('/sendmail', async (req, res) => {
  try {
    const { name, email, phone, msg } = req.body;

    // Validate fields
    if (!name || !email || !phone || !msg) {
      return res.status(400).json({ msg: 'Some fields are empty' });
    }

    if (!/^\d{10}$/.test(phone)) {
      return res.status(400).json({ msg: 'Invalid phone number' });
    }

    if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      return res.status(400).json({ msg: 'Invalid email address' });
    }

    // Email content for recruiter query
    const subject = 'New Recruiter Query Received';
    const body = `
      <h3>A recruiter has sent you a new query</h3>
      <h5>Recruiter Details</h5>
      <ul>
        <li><strong>Name:</strong> ${name}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Phone:</strong> ${phone}</li>
      </ul>
      <h5>Query Message</h5>
      <p>${msg}</p>
    `;

    // Send email
    await sendmail(subject, body);

    return res.status(200).json({ msg: 'Success' });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: 'Mail sending failed' });
  }
});

// Render assigns PORT automatically
const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
  console.log(`Server is running at port: ${PORT}`);
});
