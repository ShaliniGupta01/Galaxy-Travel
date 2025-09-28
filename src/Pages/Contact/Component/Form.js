import React from "react";

const Form = () => {
  return (
    <>
      <h1 className="heading">Contact Us</h1>

      <section className="container">
        <form>
          <div className="field">
            <p>Name</p>
            <input type="text" placeholder="Enter your name" />
          </div>
          <div className="field">
            <p>Email</p>
            <input type="email" placeholder="Enter your email" />
          </div>
          <div className="field">
            <p>Phone</p>
            <input type="tel" placeholder="Enter your phone" />
          </div>
          <div className="field">
            <p>Password</p>
            <input type="password" placeholder="Enter your password" />
          </div>

          <div className="form-button">
            <button type="submit">Submit!</button>
          </div>
        </form>
      </section>
    </>
  );
};

export default Form;
