export const EmailTemplate = ({
  name,
  email,
  subject,
  message,
}) => (
  <div>
    <h1>Contact Form Response</h1>

    <div>
      <div>
        <p>Name: <span>{name}</span></p>
        <p>Email: <span>{email}</span></p>
        <p>Subject: <span>{subject}</span></p>
        <div>Message: </div>
        <p>{message}</p>
      </div>
    </div>
  </div>
);
