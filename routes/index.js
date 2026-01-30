var express = require('express');
var router = express.Router();
var nodemailer = require('nodemailer');


router.post('/', async (req, res) => {
  const {recipients} = req.body;
  const isHtml = true;

  //security
  const apiKey = req.header('x-api-key');
   if (!apiKey || apiKey !== 'hggjgghggfyhfgyyfyfyjy') {
    return res.status(403).json({ error: 'Unknown request' });
  }

  try {
    const port = Number(465);
    const transporter = nodemailer.createTransport({
      host: 'mail.roadmateassist.co.ke',
      port: port,
      secure: port === 465,
      auth: {
        user: 'info@roadmateassist.co.ke',
        pass: 'cN*xm*8B,%m@!aG(',
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    await transporter.verify();

    for (const recipient of recipients) {
      const { email, subject, message } = recipient;

      // Prepare mail options for each recipient
      const mailOptions = {
        from: `"${"Roadmate Assist"}" <info@roadmateassist.co.ke>`,
        to: email,
        subject: subject,
        [isHtml ? "html" : "text"]: message,
      };

      // Send the email
      const results = await transporter.sendMail(mailOptions);
      return res.status(200).send({status:true, message:results});
    }
  } catch (error) {
    return { status: false, message: error };
  }

});


module.exports = router;
