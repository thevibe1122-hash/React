import React from "react";

function Page2() {
  return (
    <main style={{ maxWidth: "700px", margin: "40px auto", padding: "24px" }}>
      <h1>Contact Us</h1>
      <p>We would love to hear from you. Send us a message below.</p>

      <form
        onSubmit={(event) => event.preventDefault()}
        style={{ display: "grid", gap: "16px", marginTop: "24px" }}
      >
        <label>
          Name
          <input
            type="text"
            name="name"
            required
            style={{ display: "block", width: "100%", marginTop: "6px", padding: "10px" }}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            required
            style={{ display: "block", width: "100%", marginTop: "6px", padding: "10px" }}
          />
        </label>

        <label>
          Message
          <textarea
            name="message"
            rows="5"
            required
            style={{ display: "block", width: "100%", marginTop: "6px", padding: "10px" }}
          />
        </label>

        <button type="submit" style={{ width: "120px", padding: "10px" }}>
          Send Message
        </button>
      </form>
    </main>
  );
}

export default Page2;
