import React, { useState } from "react";
import "./slider.css";

const Card = () => {
  const portfolio = [
    {
      img: `https://course-api.com/images/people/person-1.jpeg`,
      name: `susan smith`,
      job: `web developer`,
      bio: `I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry`,
    },
    {
      img: `https://course-api.com/images/people/person-2.jpeg`,
      name: `anna johnson`,
      job: `web designer`,
      bio: `Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt glossier gastropub deep v vice franzen hell of brooklyn twee enamel pin fashion axe.photo booth jean shorts artisan narwhal.`,
    },
    {
      img: `https://course-api.com/images/people/person-4.jpeg`,
      name: `peter jones`,
      job: `intern`,
      bio: `Sriracha literally flexitarian irony, vape marfa unicorn. Glossier tattooed 8-bit, fixie waistcoat offal activated charcoal slow-carb marfa hell of pabst raclette post-ironic jianbing swag.`,
    },
    {
      img: `https://course-api.com/images/people/person-3.jpeg`,
      name: `bill anderson`,
      job: `the boss`,
      bio: `Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe cray stumptown venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic.`,
    },
  ];

  const [index, setIndex] = useState(0);
  const { img, name, job, bio } = portfolio[index];

  const prevPerson = () => {
    setIndex((prevIndex) =>
      prevIndex === 0 ? portfolio.length - 1 : prevIndex - 1
    );
  };

  const nextPerson = () => {
    setIndex((prevIndex) =>
      prevIndex === portfolio.length - 1 ? 0 : prevIndex + 1
    );
  };

  const randomPerson = () => {
    let randomIndex = Math.floor(Math.random() * portfolio.length);
    if (randomIndex === index) {
      randomIndex = (index + 1) % portfolio.length;
    }
    setIndex(randomIndex);
  };

  return (
    <div className="body">
      <div className="cards">
        <div className="card">
          <div className="img-container">
            <img src={img} alt={name} />
          </div>
          <h2>{name}</h2>
          <h3>{job}</h3>
          <p>{bio}</p>

          <div className="move-btn-container">
            <button onClick={prevPerson}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path
                  fill="currentColor"
                  d="M201.4 297.4C188.9 309.9 188.9 330.2 201.4 342.7L361.4 502.7C373.9 515.2 394.2 515.2 406.7 502.7C419.2 490.2 419.2 469.9 406.7 457.4L269.3 320L406.6 182.6C419.1 170.1 419.1 149.8 406.6 137.3C394.1 124.8 373.8 124.8 361.3 137.3L201.3 297.3z"
                />
              </svg>
            </button>
            <button onClick={nextPerson}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path
                  fill="currentColor"
                  d="M439.1 297.4C451.6 309.9 451.6 330.2 439.1 342.7L279.1 502.7C266.6 515.2 246.3 515.2 233.8 502.7C221.3 490.2 221.3 469.9 233.8 457.4L371.2 320L233.9 182.6C221.4 170.1 221.4 149.8 233.9 137.3C246.4 124.8 266.7 124.8 279.2 137.3L439.2 297.3z"
                />
              </svg>
            </button>
          </div>

          <button className="surprise-btn" onClick={randomPerson}>
            Surprise Me
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
