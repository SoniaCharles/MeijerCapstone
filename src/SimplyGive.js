import React from 'react';
import './SimplyGive.css';
import banner from './assets/simply give.png'
import henry_ford_donation from "./assets/henry_ford_donation.png"
import midwest_donations from './assets/midwest_donations.jpg'
import detroit_donation from './assets/detroit_donation.jpg'

function SimplyGive() {
  return (
    <div>
      <div class="banner">
        <img src={banner} alt="banner"/>
      </div>
      <h1>
        Whenever you shop Meijer, you help fight hunger 
        in your community through programs like Simply Give.
      </h1>
      <div className="container">
        <div class="article-photo">
          <img src={henry_ford_donation} alt="Meijer Logo" />
        </div>
        <div class="article-description">
          <h2>
            Meijer Creates Access to Healthy Foods, Supports Local Farmers 
            with Donation to Henry Ford Academy's Farm to 
            School Initiative
          </h2>
          <p>
            In alignment with its continued efforts to create access to food, Meijer 
            announced a $500,000 donation today to The Henry Ford's public charter high school, 
            Henry Ford Academy, to support its Farm to School initiative. The program provides free, 
            accessible, locally sourced, and cooked-from-scratch school lunches for every high school student.
          </p>
          <p>
            "At Meijer, we're known for providing the freshest produce. In fact, we partner with several 
            family farms spanning multiple generations – relationships my grandfather and father began 
            nearly 90 years ago," said Hank Meijer, Executive Chairman at Meijer. 
            "As a family-owned company, with the purpose of enriching lives in the communities we serve, 
            we support the incredible work The Henry Ford is doing for its Academy students and look 
            forward to this program's continued success."
          </p>
        </div>
      </div>
      <br></br>
      <div className="container">
        <div class="article-photo">
          <img src={midwest_donations} alt="midwest donations"/> 
        </div>
        <div class="article-description">
          <h2>
            Meijer Continues Fight Against Hunger with $2 Million Donation to 
            Midwest Food Bank Partners
          </h2>
          <p>
            Meijer announced a surprise $2 million donation today to 30 key food bank partners 
            to help battle hunger in its local communities. These focused donations will create 
            a larger impact helping the food banks to better meet the needs of those they serve, 
            resulting in a positive ripple effect in communities across the Midwest.
          </p>
          <p>
            "We recognize the vital role food banks play in addressing hunger 
            and are proud to stand alongside our partners to make a meaningful 
            difference in the lives of those facing food insecurity," said Rick Keyes, 
            President & CEO of Meijer. "We know there is an elevated need in many of 
            our communities, and we want to do our part to help feed our hungry 
            neighbors."
          </p>
        </div>
      </div>
      <br></br>
      <div className="container">
        <div class="article-photo">
          <img src={detroit_donation} alt="detroit donation"/>
        </div>
        <div class="article-description">
          <h2>
            Meijer Donates $250,000 to Detroit-Based Industrial Sewing and Innovation Center
          </h2>
          <p>
            Meijer announced a $250,000 donation today to the Industrial Sewing 
            and Innovation Center (ISAIC), a Detroit-based, national nonprofit 
            organization. ISAIC focuses on training the next generation of textile 
            and apparel manufacturing industry talent through an innovative curriculum 
            that combines technical skills, soft skills, and digital literacy. 
            Their work, in partnership with local employers, creates pathways to 
            sustainable careers for many who likely would not have those opportunities.
          </p>
          <p>
            ISAIC launched in 2020 to tackle two major challenges in the sewn goods 
            industry: the shortage of skilled workers and the lack of innovation 
            in U.S. domestic textile and apparel manufacturing. 
            Today, the organization benefits from the generosity of longtime Meijer 
            partner Carhartt Inc., which has provided the third floor of its 
            flagship Midtown store, spanning approximately 12,000 square feet, as a 
            dedicated space for ISAIC's operations. The space promotes worker equity 
            and empowerment in its advanced apparel manufacturing facility, and the 
            donation from Meijer will support ISAIC's ongoing advancement as it 
            continues to raise capital with the goal of expanding programming for 
            more job creation and training as it grows into a larger space.
          </p>
          <p>
            "We are incredibly grateful to Meijer and their generous contribution to 
            our mission of empowering people and transforming communities," said Jen 
            Guarino, President and CEO of ISAIC. "This donation will immensely help 
            us not only expand our space, but also increase our reach to connect with 
            more individuals who are seeking new opportunities and skills in this 
            growing sector."
          </p>
        </div>
      </div>
      <br></br>
    </div>
  );
}

export default SimplyGive;
