import nodemailer, { type SendMailOptions } from 'nodemailer';

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  file?: File;
}

export async function sendContactEmail(data: ContactFormData) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.CONTACT_EMAIL,
      pass: process.env.CONTACT_EMAIL_PASS,
    },
  });

  const mailOptions: SendMailOptions = {
    from: data.email,
    to: process.env.CONTACT_EMAIL,
    subject: `Portfolio Contact: ${data.subject}`,
    text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nPreferred Date: ${data.date}\n\n${data.message}`,
  };

  if (data.file) {
    mailOptions.attachments = [
      {
        filename: data.file.name,
        content: Buffer.from(await data.file.arrayBuffer()),
      },
    ];
  }

  await transporter.sendMail(mailOptions);
}
