import React, { useEffect, useState } from "react";

const Settings = () => {
  const [interest, setInterest] = useState(() => {
    const saved = localStorage.getItem("interest");
    console.log(
      saved.split(",").map((item) => item.trim().replace(/^"|"$/g, "")),
    );
    return saved ? JSON.parse(saved) : "";
  });
  useEffect(() => {
    localStorage.setItem("interest", JSON.stringify(interest));
  }, [interest]);
  return (
    <div className="m-12">
      <div>Settings</div>
      <textarea
        className="mt-2 border"
        type="text"
        value={interest}
        onChange={(e) => setInterest(e.target.value)}
      ></textarea>
    </div>
  );
};

export default Settings;
