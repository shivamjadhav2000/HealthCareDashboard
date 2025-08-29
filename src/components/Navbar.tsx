import React from "react";
import "./Navbar.css";

const Navbar: React.FC = () => {
  const navItems = [
    { name: "Patient", icon: "./assets/group.svg" },
    { name: "Overview", icon: "./assets/home.svg" },
    { name: "Schedule", icon: "./assets/calendar_today.svg" },
    { name: "Message", icon: "./assets/chat_bubble.svg" },
    { name: "Transaction", icon: "./assets/credit_card.svg" },
  ];
  return (
    <nav className="navbar">
      <a href="#">
        <img src="./assets/TestLogo.svg" alt="TestLogo" />
      </a>

      <div className="nav-links">
        {navItems.map((item) => (
          <a href="#" className="nav-link" key={item.name}>
            <span>
              <img src={item.icon} className="w-5" alt="" />
            </span>
            {item.name}
          </a>
        ))}
      </div>

      <div className="user-info">
        <img src="./assets/senior-woman-doctor.png" className="user-img" alt="" />
        <div className="user-text">
          <p className="user-name">Dr. Jose Simmons</p>
          <p className="user-role">General Practitioner</p>
        </div>
        <img src="./assets/settings.svg" alt="" />
        <img src="./assets/more.svg" alt="" />
      </div>
    </nav>
  );
};

export default Navbar;
