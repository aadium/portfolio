import emailjs from 'emailjs-com';
import { useState } from 'react';
import ClearRoundedIcon from '@mui/icons-material/ClearRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';

function Chat() {
    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const [loading, setLoading] = useState(false);

    function sendEmail() {
        setLoading(true);
        const name = document.querySelector('#contact-name').value;
        const email = document.querySelector('#contact-email').value;
        const message = document.querySelector('#contact-message').value;

        try {
            if (name && email && message) {
                const templateParams = {
                    from_name: name,
                    from_email: email,
                    message,
                };

                emailjs.send(serviceID, templateID, templateParams, publicKey)
                    .then((response) => {
                        console.log('SUCCESS!', response.status, response.text);
                    }, (error) => {
                        console.log('FAILED...', error);
                    });

                alert('Message sent successfully!');
            } else {
                alert('Please fill in all fields.');
            }
        } catch (error) {
            alert('An error occurred. Please try again later.');
        } finally {
            setLoading(false);
        }
    }

    function clearForm() {
        document.querySelector('#contact-name').value = '';
        document.querySelector('#contact-email').value = '';
        document.querySelector('#contact-message').value = '';
    }

    return (
        <div className="panel chat-panel">
            <h2 className="section-title">Send me a message</h2>
            <p className="chat-intro">
                I am open to freelance opportunities, full-time roles, and any other queries you might have.
            </p>
            <form
                className="contact-form"
                onSubmit={(event) => {
                    event.preventDefault();
                    sendEmail();
                }}
            >
                <input id="contact-name" type="text" placeholder="Name" className="contact-field" aria-label="Name" />
                <input id="contact-email" type="email" placeholder="Email" className="contact-field" aria-label="Email" />
                <textarea id="contact-message" placeholder="Message" className="contact-field" aria-label="Message" />
                <div className="form-actions">
                    <button type="button" className="classic-button" onClick={clearForm}>
                        <ClearRoundedIcon className="mr-2" />
                        Clear
                    </button>
                    <button type="submit" className="classic-button" disabled={loading}>
                        {loading ? 'Sending...' : 'Send'}
                        {!loading && <SendRoundedIcon className="ml-2" />}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Chat;
