import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [step, setStep] = useState(1); // 1 = email, 2 = otp
  const [error, setError] = useState("");

  function handleSendOTP() {
    setError("");

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(user => user.email === email);

    if (!foundUser) {
      setError("Email not found");
      return;
    }

    const otp = Math.floor(100000 + Math.random() * 900000);

    setGeneratedOtp(otp.toString());
    localStorage.setItem("otpEmail", email);

    alert("Your OTP is: " + otp); // simulate sending

    setStep(2);
  }

  function handleResetPassword() {
    setError("");

    if (otpInput !== generatedOtp) {
      setError("Invalid OTP");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users = users.map(user => {
      if (user.email === email) {
        return { ...user, password: newPassword };
      }
      return user;
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Password updated successfully!");

    navigate("/");
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Forgot Password</h2>

        {error && <p style={styles.error}>{error}</p>}

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <input
              style={styles.input}
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <button style={styles.button} onClick={handleSendOTP}>
              Send OTP
            </button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <input
              style={styles.input}
              placeholder="Enter OTP"
              onChange={(e) => setOtpInput(e.target.value)}
            />

            <input
              style={styles.input}
              type="password"
              placeholder="New Password"
              onChange={(e) => setNewPassword(e.target.value)}
            />

            <button style={styles.button} onClick={handleResetPassword}>
              Reset Password
            </button>
          </>
        )}

        <button style={styles.link} onClick={() => navigate("/")}>
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default ForgotPassword;

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  card: {
    background: "#f5f5f5",
    padding: "30px",
    borderRadius: "20px",
    width: "300px",
    textAlign: "center"
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "15px",
    border: "none"
  },
  button: {
    background: "#a178df",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "15px",
    marginTop: "10px"
  },
  link: {
    marginTop: "10px",
    background: "none",
    border: "none",
    color: "#6a85f1",
    cursor: "pointer"
  },
  error: { color: "red" }
};