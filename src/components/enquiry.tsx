"use client";
export function Enquiry() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const body =
          data.get("message") +
          "\n\n" +
          data.get("name") +
          "\n" +
          data.get("email");
        window.location.href =
          "mailto:ileys.rtcc@gmail.com?subject=" +
          encodeURIComponent(String(data.get("subject"))) +
          "&body=" +
          encodeURIComponent(body);
      }}
    >
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Subject
        <input name="subject" required />
      </label>
      <label>
        Message
        <textarea name="message" rows={4} required />
      </label>
      <button className="btn navy">Open in email app ↗</button>
    </form>
  );
}
