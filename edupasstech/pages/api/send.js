import { Resend } from 'resend';
import { EmailTemplate } from '../../components/templates/email_template';

const resend = new Resend('re_MHFR2PMg_5RYBTQSQ6qxyGCNzqC4CXbMb');

export default async (req, res) => {
  const { name, email, subject, message } = req.body;
  console.log(req.body)
  try {
    const { data, error } = await resend.emails.send({
      from: 'Edupass FORM reponse <hello@edupasstech.in>',
      to: ['info@edupasstech.in'],
      subject: 'Contact form reponse',
      react: EmailTemplate({
        name: name,
        email: email,
        subject: subject,
        message: message,
      }),
    });

    if (error) {
      res.status(400).json({ error });
    }

    res.status(200).json({data});
  } catch (error) {
    res.status(400).json({ error });
  }
};
