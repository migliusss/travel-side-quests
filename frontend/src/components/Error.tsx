import kitty1 from "../assets/images/kitty-1.png";

type ErrorProps = {
  error?: string;
};

export default function Error({ error }: ErrorProps) {
  return (
    <section className="message-container" role="alert">
      <h2 className="heading-tertiary">
        Uh no, things are not working on our side!
      </h2>
      <img
        src={kitty1}
        className="message-image"
        alt="A cute kitty using a laptop."
      />
      <p className="message">
        The kitty is working on it. Please be patient, it's doing it's best.
      </p>
      {error && <p className="message-details">{error}</p>}
    </section>
  );
}
