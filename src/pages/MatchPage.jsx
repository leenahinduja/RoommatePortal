import React, { useState } from "react";
import "./match.css"; // make sure this file exists

export default function MatchPage() {
  const [liked, setLiked] = useState({});
  const [visible, setVisible] = useState([1, 2, 3, 4, 5, 6]); // IDs of shown roommates

  const roommates = [
    {
      id: 1,
      name: "Chloe Lee",
      match: 92,
      image: "https://img.freepik.com/free-photo/cheerful-woman-with-binoculars_23-2147654303.jpg?semt=ais_hybrid&w=740&q=80",
      tags: ["Night Owl", "Clean Freak", "Study Buddy"],
      bio: "Creative design student looking for a chill, organized roommate. Love late-night study sessions."
    },
    {
      id: 2,
      name: "Ethan Kim",
      match: 88,
      image: "https://img.freepik.com/free-photo/front-view-cheerful-man-holding-phone-looking-straight_176420-11748.jpg",
      tags: ["Early Riser", "Social Butterfly", "Fitness Enthusiast"],
      bio: "CS major who enjoys early mornings and social gatherings. Always up for gym or games."
    },
    {
      id: 3,
      name: "Sophia Garcia",
      match: 85,
      image: "https://www.shutterstock.com/image-photo/happy-asian-teen-girl-student-260nw-1316614217.jpg",
      tags: ["Bookworm", "Quiet Time", "Vegetarian"],
      bio: "Literature major seeking a quiet, respectful roommate. Enjoys reading & plant-based meals."
    },
    {
      id: 4,
      name: "Liam Patel",
      match: 80,
      image: "https://thumb.photo-ac.com/cf/cf187884829392c03b1463c660fa61e4_t.jpeg",
      tags: ["Tech Geek", "Gamer", "Night Owl"],
      bio: "Engineering student who codes late into the night. Loves gaming and sharing tech tips."
    },
    {
      id: 5,
      name: "Amara Singh",
      match: 78,
      image: "https://img.freepik.com/free-photo/close-up-portrait-elegant-romantic-woman-with-brunette-wavy-hairs-with-stylish-retro-sunglasses-wed-knitted-sweater-female-chilling-modern-cafe-morning-drink-coffee_273443-1596.jpg?semt=ais_hybrid&w=740&q=80",
      tags: ["Yoga Lover", "Early Riser", "Vegan"],
      bio: "Calm and positive. Into yoga, plant-based meals, and early morning routines."
    },
    {
      id: 6,
      name: "Noah Johnson",
      match: 75,
      image: "https://media.istockphoto.com/id/598221526/photo/portrait-of-laughing-young-man-looking-at-camera-in-park.jpg?s=612x612&w=0&k=20&c=43Z5Jh6fwLg4MV2s7TbK2OPVKcdcmwnLdIZLc-_yKHA=",
      tags: ["Music Lover", "Friendly", "Flexible"],
      bio: "Music major with a love for jam sessions. Open-minded and easygoing with flexible habits."
    }
  ];

  const toggleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const passRoommate = (id) => {
    setVisible((prev) => prev.filter((rmId) => rmId !== id));
  };

  return (
    <div className="match-page">
      <h2>Discover students who match your lifestyle and preferences</h2>
      <div className="match-grid">
        {roommates
          .filter((rm) => visible.includes(rm.id))
          .map((rm) => (
            <div key={rm.id} className="match-card">
              <img src={rm.image} alt={rm.name} className="match-img" />
              <h3>{rm.name}</h3>
              <p className="match-percent">{rm.match}% Match</p>
              <div className="tags">
                {rm.tags.map((tag, i) => (
                  <span key={i} className="tag">{tag}</span>
                ))}
              </div>
              <p className="bio">{rm.bio}</p>
              <div className="actions">
                <button className="btn pass" onClick={() => passRoommate(rm.id)}>
                  Pass
                </button>
                <button
                  className={`btn like ${liked[rm.id] ? "active" : ""}`}
                  onClick={() => toggleLike(rm.id)}
                >
                  {liked[rm.id] ? "♥ Liked" : "♡ Like"}
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* Footer */}
      <footer className="footer">
        <h3>RoommateFinderPortal</h3>
        <p>Find your perfect student roommate with ease.</p>
        <p>© 2025 All rights reserved.</p>
      </footer>
    </div>
  );
}
