const nodemailer = require('nodemailer');

module.exports = async function sendmail(subject,body) {

    // create reusable transporter object using the default SMTP transport

    let transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",  // enter host name
      port: "465", //enter port name
      secure: true, // true for 465, false for other ports
      auth: {
        user: 'adityarai7692@gmail.com', // write your smtp account user name
        pass: 'qgmnnmfysffsvumi' // write your smtp account user password
      },
      tls : { 
            rejectUnauthorized : false  // Important for sendimg mail from localhost
      }
    
    });
  
    // send mail with defined transport object
    let info = await transporter.sendMail({
      from: 'adityarai7692@sendermail.com', // sender address
      to: "adityrai008754@gmail.com", // list of receivers
      subject: subject, // Subject line
      text: "hola ", // plain text body
      html: body // html body
    });
  
    console.log("Message sent: %s", info.messageId);
  }
