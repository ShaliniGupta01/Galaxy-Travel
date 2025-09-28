import React from "react";
import SingleCard from "./SingleCard";

const Card = () => {
  const data = [
    {
      id: 1,
      heading: "Basic",
      line1: "5 Lakhs",
      line2: "No Unlimited Access!",
      line3: "No Food",
    },
    {
      id: 2,
      heading: "Medium",
      line1: "10 Lakhs",
      line2: "Unlimited Access!",
      line3: "No Food",
    },
    {
      id: 3,
      heading: "Premium",
      line1: "20 Lakhs",
      line2: "Unlimited Access!",
      line3: "Food Included",
    },
  ];

  return (
    <>
      <h1 className="heading">Pricing</h1>
      <section className="cards">
        {data.map(({ id, heading, line1, line2, line3 }) => (
          <SingleCard
            key={id}
            heading={heading}
            line1={line1}
            line2={line2}
            line3={line3}
          />
        ))}
      </section>
    </>
  );
};

export default Card;
