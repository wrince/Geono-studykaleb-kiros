/* Base */
body {
  margin: 0;
  font-family: Arial, sans-serif;
  text-align: center;
  color: white;
  background: url("https://images.pexels.com/photos/35291222/pexels-photo-35291222.jpeg") no-repeat center center fixed;
  background-size: cover;
  overflow-x: hidden;
}

header h1, .subtitle {
  text-align: center;
}

/* Main Title */
.mainTitle {
  font-size: 2em;
  margin: 10px 0 5px;
  color: #ff00ff; /* neon pink */
  text-shadow: 0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 30px #ff00ff;
}

/* Secondary Title */
header h1:nth-of-type(2) {
  font-size: 3em;
  margin: 10px 0 5px;
  color: #00eaff;
  text-shadow: 0 0 10px #00eaff,0 0 20px #00eaff,0 0 30px #00eaff;
}

.subtitle {
  font-size: 1.5em;
  margin-bottom: 20px;
  color: #00eaff;
  text-shadow: 0 0 10px #00eaff;
}

/* Container */
.container { max-width: 900px; margin: auto; padding-bottom: 50px; }

/* Navigation */
nav button {
  padding: 10px 15px;
  margin: 5px;
  border-radius: 6px;
  border: none;
  background: rgba(0,255,255,0.2);
  color: #00eaff;
  font-weight: bold;
  cursor: pointer;
  text-shadow: 0 0 5px #00eaff;
}
nav button:hover { box-shadow: 0 0 30px #00eaff; transform: scale(1.05); }

/* Pages */
.page {
  display: none;
  background: rgba(0,0,0,0.6);
  margin: 20px;
  padding: 20px;
  border-radius: 12px;
  border: 2px solid #00eaff;
  text-align: left;
}
.page h2 { text-align: center; color: #00eaff; }

/* Inputs & Buttons */
input, select {
  padding: 6px;
  margin: 5px;
  border-radius: 6px;
  border: none;
  background: rgba(0,0,0,0.6);
  color: #00eaff;
  text-shadow: 0 0 5px #00eaff;
}
button {
  padding: 6px 10px;
  margin: 5px;
  border-radius: 6px;
  border: none;
  background: rgba(0,255,255,0.2);
  color: #00eaff;
  font-weight: bold;
  text-shadow: 0 0 5px #00eaff;
  cursor: pointer;
}
button:hoaver { box-shadow: 0 0 30px #00eaff; transform: scale(1.05); }
