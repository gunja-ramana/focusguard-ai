import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { Activity, Brain } from "lucide-react";

// ✅ Firebase
import { auth, db } from "./firebase";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "firebase/auth";

import {
  collection,
  addDoc,
  getDocs
} from "firebase/firestore";

function App() {

  // 🔐 AUTH STATE
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 📊 APP STATE
  const [form, setForm] = useState({
    focus_minutes: "",
    distractions: "",
    time: "",
    website: ""
  });

  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  // ✅ Track login
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  // 🔥 LOAD DATA (ONLY USER DATA)
  const loadHistory = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "sessions"));

      const data = querySnapshot.docs
        .map((doc, index) => ({
          name: `Session ${index + 1}`,
          ...doc.data()
        }))
        .filter((item) => item.userId === user.uid); // ✅ FILTER USER

      setHistory(data);
    } catch (err) {
      console.error("Error loading data:", err);
    }
  };

  useEffect(() => {
    if (user) loadHistory();
  }, [user]);

  const avgDistraction =
    history.reduce((a, b) => a + Number(b.distractions || 0), 0) /
    (history.length || 1);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔮 PREDICT
  const predict = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/predict",
        form
      );

      setResult(res.data);

      await addDoc(collection(db, "sessions"), {
        ...form,
        prediction: res.data.prediction,
        userId: user.uid,
        createdAt: new Date()
      });

      loadHistory();
    } catch (err) {
      console.error(err);
      alert("Backend not running ❌");
    }
  };

  // 🔐 AUTH
  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      alert(err.message);
    }
  };

  const signup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      alert(err.message);
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  // 🔥 LOGIN SCREEN
  if (!user) {
    return (
      <div style={styles.container}>
        <h2>🔐 Login to FocusGuard</h2>

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button onClick={login} style={styles.button}>
          Login
        </button>

        <button onClick={signup} style={styles.button}>
          Signup
        </button>
      </div>
    );
  }

  // 🚀 MAIN APP
  return (
    <div style={styles.container}>
      <h2>Welcome {user.email} 🎉</h2>

      <button onClick={logout} style={styles.button}>
        Logout
      </button>

      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        🧠 FocusGuard AI
      </motion.h1>

      {/* INPUT */}
      <div style={styles.card}>
        <input
          name="focus_minutes"
          placeholder="Focus Minutes"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="distractions"
          placeholder="Distractions"
          onChange={handleChange}
          style={styles.input}
        />

        <select name="time" onChange={handleChange} style={styles.input}>
          <option value="">Select Time</option>
          <option value="morning">Morning</option>
          <option value="afternoon">Afternoon</option>
          <option value="evening">Evening</option>
          <option value="night">Night</option>
        </select>

        <select name="website" onChange={handleChange} style={styles.input}>
          <option value="">Select Website</option>
          <option value="study">Study</option>
          <option value="social">Social Media</option>
          <option value="youtube">YouTube</option>
          <option value="gaming">Gaming</option>
        </select>

        <button onClick={predict} style={styles.button}>
          <Brain size={18} /> Predict
        </button>
      </div>

      {/* RESULT */}
      {result && (
        <motion.div style={styles.result}>
          <h2>{result.prediction}</h2>
          <p>{result.recommendation}</p>
        </motion.div>
      )}

      {/* CHART */}
      {history.length > 0 && (
        <div style={styles.chartBox}>
          <h3>📊 Avg Distraction: {avgDistraction.toFixed(2)}</h3>

          <h3>
            <Activity size={18} /> Distraction Trend
          </h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={history}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="distractions" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

// 🎨 STYLES
const styles = {
  container: {
    textAlign: "center",
    padding: "40px",
    background: "#0f172a",
    minHeight: "100vh",
    color: "white"
  },
  card: {
    background: "#1e293b",
    padding: "20px",
    borderRadius: "12px",
    margin: "20px auto",
    width: "320px"
  },
  input: {
    display: "block",
    margin: "10px auto",
    padding: "10px",
    width: "90%",
    borderRadius: "8px",
    border: "none"
  },
  button: {
    padding: "10px 20px",
    background: "#6366f1",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    margin: "10px"
  },
  result: {
    marginTop: "20px",
    padding: "20px",
    background: "#22c55e",
    borderRadius: "12px",
    width: "300px",
    margin: "auto"
  },
  chartBox: {
    marginTop: "40px",
    background: "#1e293b",
    padding: "20px",
    borderRadius: "12px",
    width: "600px",
    margin: "auto"
  }
};

export default App;