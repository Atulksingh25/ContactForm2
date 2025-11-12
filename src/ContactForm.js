import React, { useRef } from "react";
import emailjs from "emailjs-com";

export default function ContactForm() {
  const formRef = useRef();
  const send = (e) => {
    e.preventDefault();
    emailjs.sendForm('YOUR_SERVICE_ID','YOUR_TEMPLATE_ID', formRef.current, 'YOUR_USER_ID')
      .then(() => alert("Sent"))
      .catch(()=>alert("Error"));
  };
  return (
    <form ref={formRef} onSubmit={send} style={{padding:20}}>
      <input name="user_name" placeholder="Name" /><br/>
      <input name="user_email" placeholder="Email" /><br/>
      <textarea name="message" placeholder="Message"></textarea><br/>
      <button type="submit">Send</button>
    </form>
  );
}
