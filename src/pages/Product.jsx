import PageNav from "../components/PageNav";
import styles from "./Product.module.css";

export default function Product() {
  return (
    <main className={styles.product}>
      <PageNav />
      <section>
        <img
          src="img-1.jpg"
          alt="person with dog overlooking mountain with sunset"
        />
        <div>
          <h2>About WorldWide.</h2>
          <p>
            hello and hope you had a wonderfull experience and excited to have
            you in our crew in this adventure and i hope we all will have a
            wonderfull experience as we move along
          </p>
          <p>
            my wonderfull journey of becoming a programmer started some years
            back after working a renewable energy for some years and am very
            excite to venture into this new carear path as it is really getting
            interested as the day goes by. once again on behalf of my humble and
            my beautiful wife i hereby welcome you onboard.thanks and have a
            wonderful experience
          </p>
        </div>
      </section>
    </main>
  );
}
