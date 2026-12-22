import Button from "../components/Button";
import Input from "../components/Input";
import ProductCard from "../components/ProductCard";

export default function Home() {
  return (
    <main className="page-shell">
      <h1>UI Component Library</h1>
      <p className="page-lead">
        Isolated components documented with Storybook (run <code>npm run storybook</code>).
      </p>

      <div className="demo-grid">
        <section className="demo-box">
          <h2>Buttons</h2>
          <div className="demo-row">
            <Button label="Primary" variant="primary" />
            <Button label="Secondary" variant="secondary" />
            <Button label="Outline" variant="outline" />
            <Button label="Danger" variant="danger" />
            <Button label="Disabled" disabled />
          </div>
        </section>

        <section className="demo-box">
          <h2>Input Field</h2>
          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            helperText="Used for workspace notifications."
          />
        </section>

        <section className="demo-box">
          <h2>Product Card</h2>
          <ProductCard />
        </section>
      </div>
    </main>
  );
}
