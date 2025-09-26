// src/pages/SurveyPage.jsx
import React, { useEffect, useState } from "react";
import "./survey.css";
import Modal from "../component/Modal";
import { useNavigate } from "react-router-dom"; 

export default function SurveyPage() {
  // form state (one state per question group)
  const [q1, setQ1] = useState(""); // time preference radio
  const [q2, setQ2] = useState(""); // tidiness radio
  const [q3, setQ3] = useState(""); // wake time select
  const [q4, setQ4] = useState(""); // bed time select
  const [q5, setQ5] = useState(""); // social level radio
  const [q6, setQ6] = useState(""); // guest freq select
  const [q7, setQ7] = useState([]); // hobbies checkboxes (array)
  const [q8, setQ8] = useState(""); // budget select
  const [q9, setQ9] = useState(""); // pets radio
  const [q10, setQ10] = useState([]); // seeking checkboxes (array)
  const [q11, setQ11] = useState(""); // textarea

  const [percentage, setPercentage] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate(); 

  // helpers for checkbox toggling
  const toggleCheckbox = (value, arr, setArr) => {
    if (arr.includes(value)) setArr(arr.filter((v) => v !== value));
    else setArr([...arr, value]);
  };

  // compute progress whenever any answer changes
  useEffect(() => {
    const TOTAL = 11;
    let answered = 0;
    if (q1) answered++;
    if (q2) answered++;
    if (q3) answered++;
    if (q4) answered++;
    if (q5) answered++;
    if (q6) answered++;
    if (q7.length > 0) answered++;
    if (q8) answered++;
    if (q9) answered++;
    if (q10.length > 0) answered++;
    if (q11 && q11.trim().length > 0) answered++;

    const pct = Math.min(100, Math.round((answered / TOTAL) * 100));
    setPercentage(pct);
  }, [q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, q11]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // keep behavior same: show modal and don't navigate
    setShowModal(true);
  };

  return (
    <div className="survey-page-root">
      <main className="survey-card">
        <h1 className="survey-title">Roommate Finder Portal</h1>

        {/* Banner with progress */}
        <div className="survey-banner">
          <div className="banner-top">
            <h2>Your Compatibility Survey</h2>
            <span id="completion-percentage" className="completion-text">
              {percentage}% complete
            </span>
          </div>
          <p className="banner-sub">
            Select your lifestyle preferences to find your ideal roommate.
          </p>

          <div className="progress-track">
            <div
              id="progress-bar"
              className="progress-fill"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        <form id="compatibility-form" onSubmit={handleSubmit}>
          {/* Daily Habits */}
          <section className="section-card">
            <h3>Daily Habits</h3>
            <p className="muted">Help us understand your light or noisy routines.</p>

            <div className="q-block">
              <label className="q-label">
                Are you an early-riser or a night-owl? <span className="required">*</span>
              </label>
              <div className="options">
                <label>
                  <input type="radio" name="q1" value="early" checked={q1 === "early"} onChange={() => setQ1("early")} />
                  Fully sensitive (early morning)
                </label>
                <label>
                  <input type="radio" name="q1" value="mid" checked={q1 === "mid"} onChange={() => setQ1("mid")} />
                  Mid-way (occasionally noisy)
                </label>
                <label>
                  <input type="radio" name="q1" value="night" checked={q1 === "night"} onChange={() => setQ1("night")} />
                  Night Owl
                </label>
              </div>
            </div>

            <div className="q-block">
              <label className="q-label">
                How tidy do you plan to keep shared spaces/rooms? <span className="required">*</span>
              </label>
              <div className="options">
                <label>
                  <input type="radio" name="q2" value="very_tidy" checked={q2 === "very_tidy"} onChange={() => setQ2("very_tidy")} />
                  Very tidy (I clean frequently)
                </label>
                <label>
                  <input type="radio" name="q2" value="occasionally_tidy" checked={q2 === "occasionally_tidy"} onChange={() => setQ2("occasionally_tidy")} />
                  Moderately tidy (occasionally messy)
                </label>
                <label>
                  <input type="radio" name="q2" value="not_tidy" checked={q2 === "not_tidy"} onChange={() => setQ2("not_tidy")} />
                  Messy but manageable
                </label>
              </div>
            </div>

            <div className="two-col">
              <div className="q-block">
                <label className="q-label">What time do you generally wake up? <span className="required">*</span></label>
                <select value={q3} onChange={(e) => setQ3(e.target.value)}>
                  <option value="">Select a time</option>
                  <option value="5_7">5:00 AM - 7:00 AM</option>
                  <option value="7_9">7:00 AM - 9:00 AM</option>
                  <option value="9_11">9:00 AM - 11:00 AM</option>
                  <option value="11_plus">After 11:00 AM</option>
                </select>
              </div>

              <div className="q-block">
                <label className="q-label">What time do you usually go to bed? <span className="required">*</span></label>
                <select value={q4} onChange={(e) => setQ4(e.target.value)}>
                  <option value="">Select a time</option>
                  <option value="9_11">9:00 PM - 11:00 PM</option>
                  <option value="11_1">11:00 PM - 1:00 AM</option>
                  <option value="1_3">1:00 AM - 3:00 AM</option>
                  <option value="3_plus">After 3:00 AM</option>
                </select>
              </div>
            </div>
          </section>

          {/* Social & Lifestyle */}
          <section className="section-card">
            <h3>Social & Lifestyle</h3>
            <p className="muted">How do you typically socialize and what do you do in your free time?</p>

            <div className="q-block">
              <label className="q-label">How important is roomie socialization? <span className="required">*</span></label>
              <div className="options">
                <label>
                  <input type="radio" name="q5" value="very_social" checked={q5 === "very_social"} onChange={() => setQ5("very_social")} />
                  Very social (enjoy activities together)
                </label>
                <label>
                  <input type="radio" name="q5" value="moderately_social" checked={q5 === "moderately_social"} onChange={() => setQ5("moderately_social")} />
                  Moderately social (friendly but keep to ourselves)
                </label>
                <label>
                  <input type="radio" name="q5" value="not_social" checked={q5 === "not_social"} onChange={() => setQ5("not_social")} />
                  Keep to ourselves (prefer minimal interaction)
                </label>
              </div>
            </div>

            <div className="q-block">
              <label className="q-label">How often do you want to have guests over? <span className="required">*</span></label>
              <select value={q6} onChange={(e) => setQ6(e.target.value)}>
                <option value="">Select frequency</option>
                <option value="rarely">Rarely or never</option>
                <option value="monthly">Once or twice a month</option>
                <option value="weekly">Once a week</option>
                <option value="frequently">More than once a week</option>
              </select>
            </div>

            <div className="q-block">
              <label className="q-label">What are some of your hobbies or interests? (Select all that apply) <span className="required">*</span></label>
              <div className="grid-2">
                <label>
                  <input type="checkbox" checked={q7.includes("gaming")} onChange={() => toggleCheckbox("gaming", q7, setQ7)} />
                  Gaming / Reading
                </label>
                <label>
                  <input type="checkbox" checked={q7.includes("music")} onChange={() => toggleCheckbox("music", q7, setQ7)} />
                  Music / Art
                </label>
                <label>
                  <input type="checkbox" checked={q7.includes("cooking")} onChange={() => toggleCheckbox("cooking", q7, setQ7)} />
                  Cooking / Baking
                </label>
                <label>
                  <input type="checkbox" checked={q7.includes("sports")} onChange={() => toggleCheckbox("sports", q7, setQ7)} />
                  Sports / Fitness
                </label>
                <label>
                  <input type="checkbox" checked={q7.includes("traveling")} onChange={() => toggleCheckbox("traveling", q7, setQ7)} />
                  Traveling
                </label>
                <label>
                  <input type="checkbox" checked={q7.includes("tv")} onChange={() => toggleCheckbox("tv", q7, setQ7)} />
                  Movies / TV
                </label>
              </div>
            </div>
          </section>

          {/* Living Preferences */}
          <section className="section-card">
            <h3>Living Preferences</h3>
            <p className="muted">Information regarding rent, deposit, and negotiation.</p>

            <div className="q-block">
              <label className="q-label">What is your preferred budget range? <span className="required">*</span></label>
              <select value={q8} onChange={(e) => setQ8(e.target.value)}>
                <option value="">Select budget range</option>
                <option value="500_800">$500 - $800</option>
                <option value="800_1200">$800 - $1,200</option>
                <option value="1200_1800">$1,200 - $1,800</option>
                <option value="1800_plus">$1,800+</option>
              </select>
            </div>

            <div className="q-block">
              <label className="q-label">Are you keen on or open to living with pets? <span className="required">*</span></label>
              <div className="options">
                <label>
                  <input type="radio" name="q9" value="keen" checked={q9 === "keen"} onChange={() => setQ9("keen")} />
                  I keep pets
                </label>
                <label>
                  <input type="radio" name="q9" value="open" checked={q9 === "open"} onChange={() => setQ9("open")} />
                  Open to living with pets
                </label>
                <label>
                  <input type="radio" name="q9" value="no_pets" checked={q9 === "no_pets"} onChange={() => setQ9("no_pets")} />
                  Prefer no pets
                </label>
              </div>
            </div>

            <div className="q-block">
              <label className="q-label">Which means are you seeking a roommate for? (Select all that apply) <span className="required">*</span></label>
              <div className="grid-2">
                <label>
                  <input type="checkbox" checked={q10.includes("shared_lease")} onChange={() => toggleCheckbox("shared_lease", q10, setQ10)} />
                  Shared Lease
                </label>
                <label>
                  <input type="checkbox" checked={q10.includes("temporary_sublet")} onChange={() => toggleCheckbox("temporary_sublet", q10, setQ10)} />
                  Temporary Sublet
                </label>
                <label>
                  <input type="checkbox" checked={q10.includes("room_in_house")} onChange={() => toggleCheckbox("room_in_house", q10, setQ10)} />
                  Room in existing house
                </label>
                <label>
                  <input type="checkbox" checked={q10.includes("moving_together")} onChange={() => toggleCheckbox("moving_together", q10, setQ10)} />
                  Moving together
                </label>
              </div>
            </div>
          </section>

          {/* Additional Information */}
          <section className="section-card">
            <h3>Additional Information</h3>
            <p className="muted">Anything you'd like your potential roommates to know.</p>

            <div className="q-block">
              <label className="q-label">Is there anything specific you would like to share about your living preferences or personality? <span className="required">*</span></label>
              <textarea value={q11} onChange={(e) => setQ11(e.target.value)} rows="4" />
            </div>
          </section>

          <div className="submit-row">
            <button type="submit" className="btn-primary submit-btn">Continue</button>
          </div>
        </form>
      </main>

      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <div className="modal-inner">
            <h2>Survey Complete!</h2>
            <p>Your preferences have been saved. You can now proceed to find compatible roommates.</p>
             <button
              type="button"
              className="btn-primary"
              onClick={() => navigate("/matches")}
            >
              View Matches
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
