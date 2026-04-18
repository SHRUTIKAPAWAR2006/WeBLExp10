import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (name === "") {
      setMessage("Please enter your name!");
    } else {
      setMessage(`Thanks ${name}, we’ll contact you soon!`);
      setName("");
    }
  };

  return (
    <section id="contact">
      <h2>Contact Us</h2>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleSubmit}>Submit</button>

      <p>{message}</p>
    </section>
  );
}
export default Contact;