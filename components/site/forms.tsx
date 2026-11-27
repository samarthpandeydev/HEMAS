"use client";

import { useState } from "react";

export function WaitlistForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p className="cr-success">
        You are on the list. We write when a humanoid team slot opens, and we do not pass the address on.
      </p>
    );
  }

  return (
    <form
      className="cr-form"
      onSubmit={(event) => {
        event.preventDefault();
        setDone(true);
      }}
    >
      <label>
        Work email
        <input name="email" type="email" required placeholder="you@lab.com" autoComplete="email" />
      </label>
      <label>
        Team
        <input name="team" required placeholder="Company or lab" />
      </label>
      <label>
        Bodies you run
        <select name="bodies" defaultValue="one">
          <option value="one">One humanoid</option>
          <option value="few">A small fleet</option>
          <option value="many">A floor of them</option>
          <option value="building">We are still building the body</option>
        </select>
      </label>
      <button className="cr-button" type="submit">
        Join the waitlist
      </button>
    </form>
  );
}

export function ContactForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p className="cr-success">
        Received. A person at Chaitanya reads this. If you are asking about SMRITI access, the waitlist is the faster path.
      </p>
    );
  }

  return (
    <form
      className="cr-form"
      onSubmit={(event) => {
        event.preventDefault();
        setDone(true);
      }}
    >
      <label>
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        About
        <select name="about" defaultValue="access">
          <option value="access">SMRITI access</option>
          <option value="research">Research</option>
          <option value="press">Press</option>
          <option value="careers">Careers</option>
          <option value="other">Something else</option>
        </select>
      </label>
      <label>
        Message
        <textarea name="message" required placeholder="What are the robots doing, and what do they keep forgetting?" />
      </label>
      <button className="cr-button" type="submit">
        Send
      </button>
    </form>
  );
}
