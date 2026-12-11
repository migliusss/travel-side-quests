import kitty2 from "../assets/images/kitty-2.png";

export default function ResultsEmpty() {
  return (
    <section className="message-container">
      <h3 className="heading-tertiary">
        Sorry, we couldn't find what you were looking for...
      </h3>
      <img
        src={kitty2}
        className="message-image"
        alt="A cute kitty using a laptop."
      />
      <p className="message">
        The kitty is continuously working with adding more side quests for you
        to explore.
      </p>
    </section>
  );
}
