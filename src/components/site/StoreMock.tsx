import { projectSlug, type MockVariant } from "@/lib/mock";

type Props = {
  variant: MockVariant;
  title: string;
  caption: string;
};

const shortName = (title: string) => title.split(" ")[0];

function ScreenNav({ title }: { title: string }) {
  return (
    <header className="mock__nav">
      <span className="mock__brand">
        {shortName(title)}
        <em>.</em>
      </span>
      <span>Shop · Archive · Notes</span>
      <span>Bag (0)</span>
    </header>
  );
}

function Storefront({ title }: { title: string }) {
  const pieces = ["Archive coat", "Field bag", "Chrome ring", "Wool cap"];
  return (
    <>
      <ScreenNav title={title} />
      <div className="mock__hero">
        <span className="mock__eyebrow">Collection 04</span>
        <p className="mock__headline">
          Pieces with a <em>past</em>
        </p>
      </div>
      <div className="mock__grid">
        {pieces.map((piece, index) => (
          <div className="mock__tile" key={piece}>
            <div className="mock__thumb" />
            <div className="mock__tile-row">
              <span>{piece}</span>
              <span>{["€420", "€180", "€95", "€70"][index]}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function Product({ title }: { title: string }) {
  return (
    <>
      <ScreenNav title={title} />
      <div className="mock__pdp">
        <div className="mock__shot" />
        <div className="mock__pdp-info">
          <span className="mock__eyebrow">Object 02</span>
          <p className="mock__pdp-title">Vessel No. 02</p>
          <span className="mock__price">€ 240</span>
          <div className="mock__lines">
            <i />
            <i />
            <i />
          </div>
          <div className="mock__sizes">
            <span>38</span>
            <span>40</span>
            <span>42</span>
            <span>44</span>
          </div>
          <div className="mock__cta">Add to bag</div>
        </div>
      </div>
    </>
  );
}

function Landing({ title }: { title: string }) {
  return (
    <>
      <ScreenNav title={title} />
      <div className="mock__landing">
        <span className="mock__eyebrow">Sample layout</span>
        <p className="mock__headline">{title}</p>
        <p>
          A one-page launch: the idea, the object, the honest way to order it.
        </p>
        <span className="mock__pill">View the collection</span>
      </div>
      <div className="mock__cols">
        {["Origin", "Process", "Order"].map((label) => (
          <div key={label}>
            <b>{label}</b>
            <i />
            <i />
          </div>
        ))}
      </div>
    </>
  );
}

function TypeSpecimen({ title }: { title: string }) {
  return (
    <div className="mock__type">
      <div className="mock__type-hero">
        <b>Aa</b>
        <span>
          Bodoni Moda
          <br />
          Display / 400 italic
        </span>
      </div>
      <div className="mock__type-rows">
        {[
          [title, "Display 72 / -3%"],
          ["Nothing superfluous", "Body 17 / 1.6"],
          ["0123456789", "Tabular figures"],
        ].map(([sample, meta]) => (
          <div className="mock__type-row" key={sample}>
            <b>{sample}</b>
            <span>{meta}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const labels: Record<MockVariant, string> = {
  storefront: "Storefront",
  pdp: "Product",
  landing: "Landing",
  type: "Type",
};

/**
 * Coded screen compositions instead of fake screenshots: every gallery
 * "shot" is real DOM, so it stays crisp, themeable and fast.
 */
export function StoreMock({ variant, title, caption }: Props) {
  return (
    <figure className="mock">
      <div className="mock__bar">
        <span className="mock__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="mock__url">
          susaim.studio / {projectSlug(title)}
        </span>
        <span className="mock__tag">{labels[variant]}</span>
      </div>
      <div className="mock__screen" aria-hidden="true">
        {variant === "storefront" ? <Storefront title={title} /> : null}
        {variant === "pdp" ? <Product title={title} /> : null}
        {variant === "landing" ? <Landing title={title} /> : null}
        {variant === "type" ? <TypeSpecimen title={title} /> : null}
      </div>
      <figcaption>
        <span className="sr-only">Design mock, not a screenshot: </span>
        {caption}
      </figcaption>
    </figure>
  );
}
