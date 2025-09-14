// Uses the same styles as Product
import PageNav from "../components/PageNav";
import styles from "./Product.module.css";

export default function Product() {
  return (
    <main className={styles.product}>
      <PageNav />
      <section>
        <div>
          <h2>
            Simple pricing.
            <br />
            Just #50,000/month.
          </h2>
          <p>
            travelling is amazing experience and its also part of education
            thats why you need to invest in yourself by travelling and
            experiencing different parts of the world.in order to understand
            peoples cultures and diversity
          </p>
        </div>
        <img src="img-2.jpg" alt="overview of a large city with skyscrapers" />
      </section>
    </main>
  );
}
