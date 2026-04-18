import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");

  return (
    <section>
      <h2>Contact Us</h2>
      <input
        type="text"
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={() => alert(`Hello ${name}!`)}>Submit</button>
    </section>
  );
}
export default Contact;