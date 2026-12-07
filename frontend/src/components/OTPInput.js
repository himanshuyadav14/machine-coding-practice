import { useEffect, useRef, useState } from "react";

export const OTPInput = ({ numberOfDigits }) => {
  const inputRef = useRef([]);
  const [otp, setOtp] = useState([...Array(numberOfDigits)]);

  useEffect(() => {
    inputRef.current[0]?.focus();
  }, []);

  const handleChange = (e, index) => {
    let value = e.target.value;
    if (!(value && value >= "0" && value <= "9")) value = "";
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < numberOfDigits - 1)
      inputRef.current[index + 1]?.focus();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0)
      inputRef.current[index - 1]?.focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .slice(0, numberOfDigits)
      .split("")
      .filter((ch) => ch >= "0" && ch <= "9");
    const next = [...pasted];
    while (next.length < numberOfDigits) next.push("");
    setOtp(next);
    inputRef.current[pasted.length - 1]?.focus();
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "15px",
      }}
    >
      <div style={{ display: "flex", gap: "10px" }}>
        {[...Array(numberOfDigits)].map((_, i) => (
          <input
            key={i}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={otp[i]}
            ref={(el) => (inputRef.current[i] = el)}
            onChange={(e) => handleChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            onPaste={handlePaste}
            style={{
              width: "40px",
              height: "40px",
              textAlign: "center",
              fontSize: "18px",
              border: "2px solid #333",
              borderRadius: "8px",
            }}
          />
        ))}
      </div>
      <button
        disabled={!otp.every((d) => d !== "")}
        style={{ padding: "8px 20px" }}
      >
        Submit
      </button>
    </div>
  );
};
