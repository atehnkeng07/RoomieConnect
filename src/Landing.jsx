import React, { useState } from 'react';
import emailjs from "@emailjs/browser";
import { supabase } from '../supabaseClient';

import "./Landing.css";

function Landing ()  {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    university: "",
    yearOfStudy: "",
    interests: [],
  });

  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [showPopUp, setShowPopUp] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if(!email) {
      return;
    }

    emailjs.send (
      "service_cpcber4",
      "template_eio39a2",
      { user_email: email },
      "ddBF29cpuLjQiFVfl"
    )
    .then (
      () => {
        setSubmitted(true);
        setEmail("");
      },
      (err) => {
        console.error("FAILED...", err);
        alert("Something went wrong. Try again later.");
      }
    );
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => {
        const interests = prev.interests.includes(value)
          ? prev.interests.filter((i) => i !== value)
          : [...prev.interests, value];
        return { ...prev, interests };
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmitted = async (e) => {
    e.preventDefault();

    const { error } = await supabase.from("waiting_list").insert([
      {
        full_name: formData.fullName,
        email: formData.email,
        university: formData.university,
        year_of_study: formData.yearOfStudy,
        interests: formData.interests,
      },
    ]);

    if (!error) {
      setShowPopUp(true);
      setFormData({
        fullName: "",
        email: "",
        university: "",
        yearOfStudy: "",
        interests: [],
      });
    } else {
      console.error(error);
      alert("Failed to submit, try again.");
    }
  };

  return (
    <>
  
      <div className="hero-section">
         <div className="hero-content">
            <div className="content-text">
             <div className="comingSoon">
              <button className="coming-soon-btn">
                <img src="/users.svg" alt="users" className='soonImg'/>
                <p>Coming Soon to Buea</p>
              </button>
            </div> 

              <h2 className='text-heading' >Find Your Perfect Roommate</h2>
              <p className='text-paragraph'>
                Connect with compatible roommates in Buea and share the cost of living. Join thousands of students making housing affordable and friendships lasting.
              </p>
              <form className="input_notify" onSubmit={handleSubmit}>
                {submitted ? (
                  <p className="success-message">
                    🎉 You'll be the first to know when we launch!
                  </p>
                ) : (
                  <>
                    <input 
                      type="email" 
                      placeholder='Enter your email for updates' 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={submitted}
                      />
                    <button className="get-notified">
                      <p>Get Notified</p>
                      <img 
                        src="/move-right.svg" alt="move-right" className='notif-image' 
                      />
                    </button>
                  </>
                )}
              </form>
             
              <div className="icons-cards">
                <div className="card-content">
                  <img src="/users.svg" alt="users" />
                  <h2>500+</h2>
                  <p>Students Waiting</p>
                </div>
                <div className="card-content">
                  <img src="/house.svg" alt="house" />
                  <h2>200+</h2>
                  <p>Properties Ready</p>
                </div>
                <div className="card-content">
                  <img src="/shield.svg" alt="shield" />
                  <h2>100%</h2>
                  <p>Verified Safe</p>
                </div>
              </div>
            </div>
          </div>

          <div className="content-image">
            <div className="image-text">
              <img src="/roomImage.jpg" alt="" className='people-image'/>
              <div className="compatibility">
                <div className="perfectImage">
                 <img src="users.svg" alt="users" className='compt'/>
                </div>
                <div className="compact-text">
                  <p className='first-para'>Perfect Match!</p>
                  <p className='sec-para'>95% compatibility</p>
                </div>
              </div>
            </div>
          </div>
      </div>

      <div className="housing-challenge">
        <div className="challengeText-heading">
          <h2 className='challenge-heading' >The Housing Challenge in <span>Buea</span></h2>
          <p className='challenge-paragraph'>
            Rising rental costs are making it impossible for students to find affordable, quality housing alone.
          </p>
        </div> 
        <div className="challenge-cards-image">
          <div className="icons-challenges">
            <div className="challenge-content">
              <img src="/trending-up.svg" alt="users" />
              <div className="details">
                <h2>Skyrocketing Rent Prices</h2>
                <p>Single rooms now cost 35,000-45,000 FCFA per month - beyond most students' budgets.</p>
              </div>
            </div>
            <div className="challenge-content">
              <img src="/dollar-sign.svg" alt="house" />
              <div className="details">
                <h2>Financial Strain on Families</h2>
                <p>Parents struggle to afford high rents year-round, leading to housing instability.</p>
              </div>
            </div>
            <div className="challenge-content">
              <img src="/users.svg" alt="shield" />
              <div className="details">
                <h2>Lack of Trust & Networks</h2>
                <p>New students can't find trustworthy roommates, leading to scams and poor living conditions.</p>
              </div>
            </div>
          </div>
            <div className="rightChallenge-image">
              <div className="image-challenge">
                <img src="/roomImage2.jpg" alt=""/>
              </div>
            </div>
        </div>
      </div>


      <div className="housing-solution">
        <div className="solutionText-heading">
          <h2 className='solution-heading' >Our <span>Solution</span></h2>
          <p className='solution-paragraph'>
            RoomMate Finder connects verified students for safe, affordable shared housing.
          </p>
        </div> 
        <div className="solution-cards-image">
            <div className="solution-content">
              <div className="icon-wrapper">
               <img src="/users.svg" alt="users" />
              </div>
              <div className="sol-details">
                <h2>Smart Matching</h2>
                <p>Our algorithm matches you with compatible roommates based on lifestyle, budget, and preferences.</p>
              </div>
            </div>
            <div className="solution-content">
              <div className="icon-wrapper">
                <img src="/dollar-sign.svg" alt="dollar" />
              </div>
              <div className="sol-details">
                <h2>Cost Sharing</h2>
                <p>Split rent, utilities, and other expenses to reduce individual costs by up to 60%.</p>
              </div>
            </div>
            <div className="solution-content">
              <div className="icon-wrapper">
                <img src="/heart.svg" alt="heart" />
              </div>
              <div className="sol-details">
                <h2>Safe Community</h2>
                <p>Verified student profiles, reviews, and secure communication ensure trustworthy connections.</p>
              </div>
            </div>
          </div>
      </div>


      <div className="housing-thingToKnow">
        <div className="KnowContent">
          <div className="toKnowText-heading">
            <h2 className='toKnow-heading' >Everything You Need to Find <span>Perfect Housing</span></h2>
            <p className='toKnow-paragraph'>
              Our platform is designed specifically for Buea students, with features that make finding roommates and housing safe, easy, and reliable.
            </p>
          </div> 
          <div className="toKnow-image">
            <img src="/roomImage3.jpg" alt="" />
          </div>
          <div className="toKnow-cards-image">
              <div className="toKnow-content">
                <div className="knowIcon-wrapper">
                <img src="/users.svg" alt="users" />
                </div>
                <div className="know-details">
                  <h2>Smart Roommate Matching</h2>
                  <p>Advanced algorithm matches you with compatible roommates based on lifestyle, study habits, and budget preferences.</p>
                </div>
              </div>
              <div className="toKnow-content">
                <div className="knowIcon-wrapper">
                  <img src="/house.svg" alt="house" />
                </div>
                <div className="know-details">
                  <h2>Verified Property Listings</h2>
                  <p>Browse through verified accommodations with detailed photos, amenities, and transparent pricing.</p>
                </div>
              </div>
              <div className="toKnow-content">
                <div className="knowIcon-wrapper">
                  <img src="/shield.svg" alt="shield" />
                </div>
                <div className="know-details">
                  <h2>Secure Identity Verification</h2>
                  <p>All users verified through student ID and university email for a safe, trusted community.</p>
                </div>
              </div>
              <div className="toKnow-content">
                <div className="knowIcon-wrapper">
                  <img src="/message-circle.svg" alt="message-circle" />
                </div>
                <div className="know-details">
                  <h2>Safe Communication</h2>
                  <p>Chat with potential roommates through our secure messaging system before meeting in person.</p>
                </div>
              </div>
              <div className="toKnow-content">
                <div className="knowIcon-wrapper">
                  <img src="/star.svg" alt="star" />
                </div>
                <div className="know-details">
                  <h2>Review & Ratings</h2>
                  <p>Read reviews from previous roommates and rate your housing experience to help others.</p>
                </div>
              </div>
              <div className="toKnow-content">
                <div className="knowIcon-wrapper">
                  <img src="/map-pin.svg" alt="map-pin" />
                </div>
                <div className="know-details">
                  <h2>Location-Based Search</h2>
                  <p>
                    Find housing near your university or preferred areas in Buea with our interactive map feature. 
                  </p>
                </div>
              </div>
          </div>
        </div>
        <div className="know-soon">
          <h2 className='titles'>Cooming Soon</h2>

          <div className="know-soon-container">
            <div className="soon-flex">
              <div className="icons-wrapper">
                <img src="/shield.svg" alt="shield" />
              </div>
              <div className="key-details">
                <p>AI-Powered Recommendations</p>
              </div>
            </div>
            <div className="soon-flex">
              <div className="icons-wrapper">
                <img src="/shield.svg" alt="shield" />
              </div>
              <div className="key-details">
                <p>Integrated Payment System</p>
              </div>
            </div>
            <div className="soon-flex">
              <div className="icons-wrapper">
                <img src="/shield.svg" alt="shield" />
              </div>
              <div className="key-details">
                <p>Multi-language Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      

     <div className="info-community">
      {showPopUp ? (
        <div className="joined">
          <div className="joinedImage">
            <img src="mail.png" alt="mail" />
          </div>
          <div className="joined-thanks">
            <h2>Thank You for Joining!</h2>
            <p>
              You're now on our priority list. We'll send you exclusive updates and early access when RoomMate Finder launches.
            </p>
            <div className="joined-confirmation">
              <p>
                🎉 You'll receive a confirmation email shortly with more details about what's coming next!   
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="be-first">
            <h2>Be First to Experience <span>RoomMate Finder</span></h2>
            <p>Join our waiting list and get priority access when we launch. Plus, early members get exclusive features!</p>
          </div>
          <div className="join-community">
            <div className="header-conts">
              <h2>Join the Community</h2>
              <p>Help us build the perfect platform for Buea students</p>
            </div>
            <form onSubmit={handleSubmitted}>
              <div className='form'>
                <div className="label-input-icons">         
                  <div className="label-contents">
                    <img src="users.svg" alt="user" />
                    <label htmlFor="name">Full Name</label>
                  </div>
                  <input 
                    type="text" 
                    placeholder='Enter your full name'
                    name='fullName'
                    value={formData.fullName}
                    required
                    onChange={handleChange}
                    disabled={showPopUp}
                  />
                </div>
                <div className="label-input-icons">      
                  <div className="label-contents">
                    <img src="mail.png" alt="email" />
                    <label htmlFor="email">Email Address</label>
                  </div>
                  <input 
                    type="email" 
                    placeholder='your.email@university.com' 
                    name='email'
                    value={formData.email}
                    required
                    onChange={handleChange}
                    disabled={showPopUp}
                  />
                </div>
                <div className="label-input-icons">      
                  <div className="label-contents">
                    <img src="graduation-cap.png" alt="university" />
                    <label htmlFor="university">University</label>
                  </div>
                  <input 
                    type="text" 
                    placeholder='e.g.,University of Buea' 
                    name='university' 
                    value={formData.university}
                    required
                    onChange={handleChange}
                    disabled={showPopUp}
                  />
                </div>
                <div className="label-input-icons">      
                  <div className="label-contents">
                    <img src="map-pin.svg" alt="map-pin" />
                    <label htmlFor="YearOfStudy">Year of Study</label>
                  </div>
                  <input 
                    type="text" 
                    placeholder='e.g.,Level 200, final Year' 
                    name='yearOfStudy'
                    value={formData.yearOfStudy} 
                    required
                    onChange={handleChange}
                    disabled={showPopUp}
                  />
                </div>
              </div>
              <div className="interests-section">
                <h3>I'm interested in:</h3>

                <div className="interests-checkbox">
                  <div className="check-details">
                    <input 
                      type="checkbox" 
                      name='interests'
                      value="Finding a roommate"
                      checked={formData.interests.includes("Finding a roommate")}
                      onChange={handleChange}
                    />
                    <label htmlFor="checkbox">Finding a roommate</label>
                  </div>
                  <div className="check-details">
                    <input 
                      type="checkbox" 
                      name='interests' 
                      value="Sharing housing costs"
                      checked={formData.interests.includes("Sharing housing costs")}
                      onChange={handleChange}
                    />
                    <label htmlFor="checkbox">Sharing housing costs</label>
                  </div>
                  <div className="check-details">
                    <input 
                      type="checkbox" 
                      name='management' 
                      value="Property management"
                      checked={formData.interests.includes("Property management")}
                      onChange={handleChange}
                    />
                    <label htmlFor="checkbox">Property management</label>
                  </div>
                  <div className="check-details">
                    <input 
                      type="checkbox" 
                      name='property' 
                      value="Listing my property"
                      checked={formData.interests.includes("Listing my property")}
                      onChange={handleChange}
                    />
                    <label htmlFor="checkbox">Listing my property</label>
                  </div>
                  <div className="check-details">
                    <input 
                      type="checkbox" 
                      name='safe' 
                      value="Safe student community"
                      checked={formData.interests.includes("Safe student community")}
                      onChange={handleChange}
                    />
                    <label htmlFor="checkbox">Safe student community</label>
                  </div>
                  <div className="check-details">
                    <input 
                      type="checkbox" 
                      name='access' 
                      value="Early beta access"
                      checked={formData.interests.includes("Early beta access")}
                      onChange={handleChange}
                    />
                    <label htmlFor="checkbox">Early beta access</label>
                  </div>
                </div>
                <div className="check-agree">
                  <input 
                    type="checkbox" 
                    name='terms' checked
                  />
                  <label htmlFor="agree">I want to receive updates about RoomMate Finder's launch and features</label>
                </div>
                <div className="waiting-list">
                  <button className="join-list">
                    <p>Join the Waiting List</p>
                    <img src="move-right.svg" alt="move-right" />
                  </button>
                </div>
              </div>
            </form>
          </div>
       </> 
      )}
     </div>

      <footer className='footer'>
        <div className="footer-content">
          <div className="finder-content">
            <h2>RoomMate Finder</h2>
            <p className='connects'>
              Connecting Buea students with compatible roommates and affordable housing. Making university life more affordable, secure, and social
            </p>
            <div className="touchSlogan">
              <span className="icon">
                <img src="heart.svg" alt="heart" />
              </span>
              <p>Made with love for the Buea students and it's community</p>
            </div>
          </div>
          <div className="getInTouch-content">
            <h2>Get in Touch</h2>
            <div className="contact-details">
              <div className="details-inTouch">
                <img src="mail.png" alt="" />
                <p>hello@roommatefinder.cm</p>
              </div>
              <div className="details-inTouch">
                <img src="map-pin.svg" alt="map-pin" />
                <p>Buea, South West Region</p>
              </div>
              <div className="details-inTouch">
                 <img src="circle-check.png" alt="map-pin" />
                <p>Launching Q2 2025</p>
              </div>
            </div>
          </div>
          <div className="comingSoon-content">
            <h2>Coming Soon</h2>
            <p>Mobile App</p>
            <p>Property Management</p>
            <p>Community Forums</p>
            <p>Multi-language Support</p>
          </div>
        </div>
        <div className="footer-last-content">
          <div className="last-content">
            <p>© 2024 RoomMate Finder. Designed for Buea students.</p>
          </div>
          <div className="second-last">
            <div className="sec-last-content">
              <p>Privacy Policy</p>
            </div>
            <div className="sec-last-content">
              <p>Terms of Service</p>
            </div>
            <div className="sec-last-content">
              <p>Support</p>
            </div>
          </div>
        </div>

      </footer>
    
    </>
  )
}
export default Landing;