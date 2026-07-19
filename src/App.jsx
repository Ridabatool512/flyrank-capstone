import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [theme, setTheme] = useState("Light");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Settings Saved!");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h1>Settings</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option>Light</option>
          <option>Dark</option>
        </select>

        <br /><br />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default App;