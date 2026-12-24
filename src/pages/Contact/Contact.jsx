import { useState } from "react";
import { FaEnvelope, FaInstagram, FaWhatsapp } from "react-icons/fa";
import "./Contact.css";

const WHATSAPP_NUMBER = "96181725047";
const EMAIL = "hello@sukunbookstore.com";
const INSTAGRAM = "https://www.instagram.com/sukun.bookstore?lqvp=djU1OHVycDRnd2V1"; 

const cards = [
  { icon: FaWhatsapp, title: "WhatsApp", text: "+961 81 725 047", href: `https://wa.me/${WHATSAPP_NUMBER}` },
  { icon: FaInstagram, title: "Instagram", text: "Follow SUKUN", href: INSTAGRAM },
  { icon: FaEnvelope, title: "Email", text: EMAIL, href: `mailto:${EMAIL}` },
];

function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `مرحباً SUKUN\nالاسم: ${name}\n\n${message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <main className="contact-page">
      <header>
        <span>GET IN TOUCH</span>
        <h1>Let's talk <em>books.</em></h1>
        <p>Looking for a book or have a question? We'd love to hear from you.</p>
      </header>

      <div className="contact-cards">
        {cards.map(({ icon: Icon, title, text, href }) => (
          <a key={title} href={href} target="_blank" rel="noopener noreferrer">
            <Icon />
            <h3>{title}</h3>
            <p>{text}</p>
          </a>
        ))}
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>Send us a message</h2>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" dir="auto" required />
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your message" aria-label="Your message" rows="5" dir="auto" required />
        <button type="submit"><FaWhatsapp /> Send via WhatsApp</button>
      </form>
    </main>
  );
}

export default Contact;