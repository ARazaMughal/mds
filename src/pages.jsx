import React from "react";
import { featuredCategories, products } from "./data/products.js";
import { ArrowIcon, ContactLink } from "./SiteLayout.jsx";
import { Link, useSearchParams } from "react-router-dom";
import { useLanguage } from "./i18n.jsx";

function ProductCard({ product, number }) {
  const { t } = useLanguage();

  return (
    <Link className="product-card" to={product.href}>
      <div className={`product-visual ${product.imageClass}`}>
        <span className="product-number">{number || product.number}</span>
        <img src={product.image} alt={t(product.imageAlt)} loading="lazy" />
        <span className="product-open" aria-hidden="true">
          <ArrowIcon diagonal />
        </span>
      </div>
      <div className="product-info">
        <span className="product-category">{t(product.category)}</span>
        <h3>{t(product.name)}</h3>
        <p>{t(product.description)}</p>
      </div>
    </Link>
  );
}

function PageBanner({ eyebrow, title, description, image, imageAlt }) {
  const { t } = useLanguage();

  return (
    <section className={`page-banner${image ? "" : " page-banner--text-only"}`}>
      <div className="page-container page-banner-inner">
        <div className="page-banner-copy">
          <div className="eyebrow eyebrow--light">
            <span className="eyebrow-dot" />
            {t(eyebrow)}
          </div>
          <h1>{t(title)}</h1>
          <p>{t(description)}</p>
        </div>
        {image && (
          <div className="page-banner-art">
            <span className="banner-art-orbit" />
            <img src={image} alt={t(imageAlt)} />
          </div>
        )}
      </div>
    </section>
  );
}

function Breadcrumbs({ current, parent = "Machinery" }) {
  const { t } = useLanguage();

  return (
    <nav className="breadcrumbs page-container" aria-label={t("Breadcrumb")}>
      <Link to="/">{t("Home")}</Link>
      <ArrowIcon />
      {parent && (
        <>
          <Link to="/products/">{t(parent)}</Link>
          <ArrowIcon />
        </>
      )}
      <span aria-current="page">{t(current)}</span>
    </nav>
  );
}

function HomePage() {
  const { isUrdu, t } = useLanguage();

  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-inner page-container">
          <div className="hero-copy">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              {t("ENGINEERED IN OKARA, PAKISTAN")}
            </div>
            <div className="hero-title-row">
              <h1 className="hero-title--company">
                {isUrdu ? (
                  <>
                    معراج دین سنز
                    <br />
                    <span>انجینئرنگ ورکس</span>
                    <br />
                    اوکاڑہ، پاکستان۔
                  </>
                ) : (
                  <>
                    Miraj Din Sons
                    <br />
                    <span>Engineering Works</span>
                    <br />
                    Okara, Pakistan.
                  </>
                )}
              </h1>
              <img
                className="hero-mobile-logo"
                src="/images/pic.png"
                alt=""
                aria-hidden="true"
              />
            </div>
            <p className="hero-description">
              {t("Engineered in Okara, our oil expeller helps businesses press mustard, sunflower and sesame seeds.")}
            </p>
            <div className="hero-actions">
              <Link className="button button--lime" to="/#products">
                {t("Explore our machinery")} <ArrowIcon />
              </Link>
              <Link className="text-link text-link--light" to="/#about">
                {t("Get to know us")}
              </Link>
            </div>
            <div className="hero-note">
              <span className="hero-note-line" />
              {t("Serving Pakistan's agricultural businesses")}
            </div>
          </div>

          <div className="hero-visual hero-visual--brand">
            <div className="hero-orbit hero-orbit--one" />
            <div className="hero-orbit hero-orbit--two" />
            <div className="hero-image-wash" />
            <img
              className="hero-logo"
              src="/images/pic.png"
              alt={t("Miraj Din Sons Engineering Works logo")}
              fetchPriority="high"
            />
            <div className="hero-caption">
              <span className="caption-kicker">{t("ENGINEERED IN OKARA")}</span>
              <span className="caption-title">{t("Agricultural machinery")}</span>
              <Link to="/products/" aria-label={t("Explore our machinery")}>
                <ArrowIcon diagonal />
              </Link>
            </div>
            <div className="hero-stamp" aria-hidden="true">
              <span>MDS</span>
              <span>{t("BUILT TO WORK")}</span>
            </div>
          </div>
        </div>
        <Link className="hero-scroll" to="/#products">
          <span className="scroll-line" />
          {t("SCROLL TO EXPLORE")}
        </Link>
        <span className="hero-index" aria-hidden="true">
          01 <span /> 04
        </span>
      </section>

      <section className="intro-strip" aria-label={t("What we make")}>
        <div className="page-container intro-strip-inner">
          <span>{t("Dependable machinery.")}</span>
          <span className="intro-divider" aria-hidden="true" />
          <span>{t("Thoughtful engineering.")}</span>
          <span className="intro-divider" aria-hidden="true" />
          <span>{t("Made in Okara.")}</span>
          <Link to="/products/">
            {t("Find your machine")} <ArrowIcon />
          </Link>
        </div>
      </section>

      <section className="products-section section-pad" id="products">
        <div className="page-container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                {t("OUR MACHINERY")}
              </div>
              <h2>
                {t("Made for your")}
                <br />
                {t("kind of work.")}
              </h2>
            </div>
            <div className="section-heading-note">
              {t("From the field to the mill, our machines are designed around the essential work behind every day.")}
            </div>
          </div>
          <div className="product-grid">
            {featuredCategories.map((product) => (
              <ProductCard product={product} key={product.number} />
            ))}
          </div>
          <div className="product-footer">
            <span>{t("Not sure where to start?")}</span>
            <Link className="text-link" to="/contact/">
              {t("Talk to our team")} <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="page-container about-layout">
          <div className="about-photo">
            <img
              src="/images/Chakki-New-removebg-preview.png"
              alt={t("Wheat grinder machine manufactured by MDS")}
              loading="lazy"
            />
            <div className="photo-tag">
              <span className="photo-tag-dot" />
              {t("ENGINEERED IN OUR OKARA WORKSHOP")}
            </div>
            <span className="photo-index" aria-hidden="true">
              {t("MDS / PK")}
            </span>
          </div>
          <div className="about-copy">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              {t("A LOCAL NAME IN ENGINEERING")}
            </div>
            <h2>
              {t("Good work")}
              <br />
              <span>{t("starts with")}</span> {t("good tools.")}
            </h2>
            <p>
              {t("At Miraj Din Sons Engineering Works, we build practical agricultural machinery for the people who turn crops into livelihoods. Our workshop is in Okara, and our focus is simple: make hardworking machines and stand behind our work.")}
            </p>
            <Link className="button button--outline-light" to="/contact/">
              {t("Get in touch")} <ArrowIcon />
            </Link>
            <div className="about-location">
              <span className="location-mark">
                {isUrdu ? t("Pakistan short") : "PK"}
              </span>
              <span>
                <strong>{t("Rooted in Okara")}</strong>
                <small>{t("Punjab, Pakistan")}</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="page-container">
          <div className="contact-heading">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              {t("LET'S TALK MACHINERY")}
            </div>
            <h2>{t("Tell us what you need.")}</h2>
            <p>{t("Our team is here to help you find the right machine.")}</p>
          </div>
          <div className="contact-grid">
            <ContactLink
              kind="phone"
              label={t("CALL OUR TEAM")}
              value="0334 740 7242"
              href="tel:+923347407242"
            />
            <ContactLink
              kind="email"
              label={t("EMAIL US")}
              value="info@mdsengineeringworks.com"
              href="mailto:info@mdsengineeringworks.com"
            />
            <ContactLink
              kind="location"
              label={t("COME FIND US")}
              value={t("Lahore–Multan GT Road, Okara")}
              href="https://www.google.com/maps/place/Miraj+Din+Sons+Engineering+Works+Okara+,+Punjab+Pakistan/@30.8147796,73.4616113,17z/data=!3m1!4b1!4m6!3m5!1s0x3922a7a1114bf7f1:0x820f99a0e590ebc5!8m2!3d30.8147796!4d73.4641862!16s%2Fg%2F11fv7x2v09!5m1!1e4?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
              external
            />
          </div>
          <Link className="contact-page-link" to="/contact/">
            {t("Visit our contact page")} <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}

function CatalogPage({ flourOnly = false }) {
  const { t } = useLanguage();
  const list = flourOnly ? products.filter((product) => product.group === "flour") : products;
  const title = flourOnly ? "Flour & grain machines" : "Machinery for the work ahead";
  const description = flourOnly
    ? "Explore our wheat grinders and grain grader, made for practical, everyday milling."
    : "Explore agricultural machinery for milling grain, pressing oil seeds, cleaning wheat and preparing livestock feed.";

  return (
    <main>
      <PageBanner
        eyebrow={flourOnly ? "FLOUR & GRAIN" : "THE MDS RANGE"}
        title={title}
        description={description}
        image={flourOnly ? products[1].image : products[0].image}
        imageAlt={flourOnly ? products[1].imageAlt : products[0].imageAlt}
      />
      <Breadcrumbs
        current={flourOnly ? "Flour & grain machines" : "All machinery"}
        parent={null}
      />
      <section className="catalog-section section-pad">
        <div className="page-container">
          <div className="catalog-intro">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                {t(flourOnly ? "MILLING & GRAIN CLEANING" : "BUILT FOR REAL-WORLD WORK")}
              </div>
              <h2>{t(flourOnly ? "Find the right fit for your mill." : "Practical machines. Clear details.")}</h2>
            </div>
            <p>
              {t(flourOnly
                ? "Compare the available sizes and specifications, then speak with our team about your setup."
                : "Choose a machine to explore its capabilities, requirements and key specifications.")}
            </p>
          </div>
          <div className="product-grid product-grid--catalog">
            {list.map((product) => (
              <ProductCard product={product} key={product.href} />
            ))}
          </div>
          <div className="catalog-help">
            <div>
              <strong>{t("Need help choosing?")}</strong>
              <span>{t("Tell us about your operation and we’ll point you in the right direction.")}</span>
            </div>
            <Link className="button button--dark" to="/contact/">
              {t("Talk to our team")} <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function ProductDetailPage({ product }) {
  const { isUrdu, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedSize = product.sizes?.find(
    (size) => size.name === searchParams.get("size"),
  ) ?? product.sizes?.[0];
  const sizeSpecifications =
    selectedSize?.specifications ?? product.specifications;
  const sizeRequirements = selectedSize?.requirements ?? product.requirements;
  const hasSizeSpecifications = selectedSize?.hasSpecifications !== false;
  const related = products.filter((item) => item.href !== product.href).slice(0, 3);
  const enquiryParams = new URLSearchParams({ machine: product.name });
  if (selectedSize) enquiryParams.set("size", selectedSize.name);
  const enquiryHref = `/contact/?${enquiryParams.toString()}`;

  function chooseSize(size) {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("size", size.name);
    setSearchParams(nextParams);
  }

  return (
    <main>
      <section className="detail-hero">
        <Breadcrumbs current={product.name} />
        <div className="page-container">
          <div className="detail-hero-layout">
            <div className="detail-hero-copy">
              <span className="detail-category">{t(product.category)}</span>
              <h1>{t(product.name)}</h1>
              <p>{t(product.description)}</p>
              <div className="detail-actions">
                <Link className="button button--lime" to={enquiryHref}>
                  {t("Ask about this machine")} <ArrowIcon />
                </Link>
                <a className="text-link text-link--light" href="tel:+923347407242">
                  {t("Call")} <bdi dir="ltr">0334 740 7242</bdi>
                </a>
              </div>
            </div>
            <div className={`detail-art ${product.imageClass}`}>
              <span className="detail-art-circle detail-art-circle--outer" />
              <span className="detail-art-circle detail-art-circle--inner" />
              <img src={product.image} alt={t(product.imageAlt)} />
              <span className="detail-art-caption">{t("MADE IN OKARA · PAKISTAN")}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="detail-content section-pad">
        <div className="page-container detail-content-layout">
          <div className="detail-main">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              {t("PRODUCT OVERVIEW")}
            </div>
            <h2>{t("Built to do its job, day after day.")}</h2>
            <p className="detail-description">{t(product.overview)}</p>
            {product.sizes && (
              <div className="chakki-size-section">
                <div className="size-section-heading">
                  <h3>{t("Available chakki sizes")}</h3>
                  <span>{t(selectedSize?.name)}</span>
                </div>
                <div
                  className="size-options"
                  role="group"
                  aria-label={t("Select chakki size")}
                >
                  {product.sizes.map((size) => (
                    <button
                      className={
                        size.name === selectedSize?.name ? "is-selected" : ""
                      }
                      type="button"
                      aria-pressed={size.name === selectedSize?.name}
                      key={size.name}
                      onClick={() => chooseSize(size)}
                    >
                      {t(size.name)}
                    </button>
                  ))}
                </div>
                <p>
                  {t("Select a size to see its available specifications. Ask our team about options without listed specifications.")}
                </p>
              </div>
            )}
            {product.suitableFor?.length > 0 && (
              <div className="suitable-materials">
                <h3>{t("Suitable for processing")}</h3>
                <div className="material-list">
                  {product.suitableFor.map((material) => (
                    <span key={material}>{t(material)}</span>
                  ))}
                </div>
              </div>
            )}
            {product.youtubeVideoId && (
              <section className="product-video">
                <h3>{t("Watch a machine demonstration")}</h3>
                <div className="video-frame">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${product.youtubeVideoId}`}
                    title={`${t("Watch a machine demonstration")} — ${t(product.name)}`}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </section>
            )}
          </div>

          <aside className="detail-specs">
            <div className="specs-heading">
              <span className="eyebrow">{t("MACHINE DETAILS")}</span>
              <span className="specs-status">
                <span />
                {selectedSize?.name
                  ? isUrdu
                    ? `${t(selectedSize.name)} سائز`
                    : `SIZE · ${selectedSize.name}`
                  : t("KEY SPECIFICATIONS")}
              </span>
            </div>
            {!hasSizeSpecifications ? (
              <p className="spec-note">
                {isUrdu
                  ? `${t(selectedSize.name)} سائز کی تازہ خصوصیات اور بجلی کی ضرورت جاننے کے لیے ہماری ٹیم سے رابطہ کریں۔`
                  : `${t("Contact our team for current specifications and power requirements for the")} ${selectedSize.name} ${t("size.")}`}
              </p>
            ) : sizeSpecifications.length > 0 ? (
              <dl className="spec-list">
                {sizeSpecifications.map((spec) => (
                  <div className="spec-row" key={spec.label}>
                    <dt>{t(spec.label)}</dt>
                    <dd>{t(spec.value)}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="spec-note">
                {t("Contact our team for machine dimensions and production details.")}
              </p>
            )}
              {hasSizeSpecifications && sizeRequirements.length > 0 && (
              <div className="requirements-block">
                <h3>{t("Power requirements")}</h3>
                <dl className="spec-list spec-list--requirements">
                    {sizeRequirements.map((requirement) => (
                    <div className="spec-row" key={requirement.label}>
                      <dt>{t(requirement.label)}</dt>
                      <dd>{t(requirement.value)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            <Link className="spec-contact" to={enquiryHref}>
              {t("Request a quote")}
              {selectedSize ? ` · ${t(selectedSize.name)}` : ""}{" "}
              <ArrowIcon />
            </Link>
          </aside>
        </div>
      </section>

      <section className="related-section section-pad">
        <div className="page-container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                {t("EXPLORE MORE")}
              </div>
              <h2>{t("Other machines we make.")}</h2>
            </div>
            <Link className="text-link" to="/products/">
              {t("View all machinery")} <ArrowIcon />
            </Link>
          </div>
          <div className="product-grid product-grid--catalog">
            {related.map((item) => (
              <ProductCard product={item} key={item.href} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function ContactPage() {
  const { isUrdu, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const requestedMachine = searchParams.get("machine");
  const requestedSize = searchParams.get("size");
  const requestedProduct = products.find(
    (product) => product.name === requestedMachine,
  );
  const enquirySubject = [
    isUrdu ? "ایم ڈی ایس مشین کے متعلق معلومات" : "MDS machine enquiry",
    requestedMachine,
    requestedSize,
  ]
    .filter(Boolean)
    .join(" — ");

  return (
    <main>
      <PageBanner
        eyebrow="WE’RE HERE TO HELP"
        title="Let’s talk about your work."
        description="Looking for a machine or have a question? Get in touch with the MDS team in Okara."
        image={requestedProduct?.image}
        imageAlt={requestedProduct?.imageAlt}
      />
      <Breadcrumbs current="Contact" parent={null} />
      <section className="contact-page-section section-pad">
        <div className="page-container contact-page-layout">
          <div className="contact-page-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              {t("START A CONVERSATION")}
            </div>
            <h2>{t("We’ll help you find the right machine.")}</h2>
            {requestedMachine ? (
              <p className="quote-context">
                {isUrdu ? (
                  <>
                    آپ <strong>{t(requestedMachine)}</strong> کے بارے میں پوچھ رہے ہیں
                    {requestedSize && <> — سائز <strong>{t(requestedSize)}</strong></>}.
                    اس مشین کی مزید معلومات کے لیے رابطہ کریں۔
                  </>
                ) : (
                  <>
                    You&apos;re asking about <strong>{requestedMachine}</strong>
                    {requestedSize && <> — size <strong>{requestedSize}</strong></>}.
                    Contact us to discuss this machine.
                  </>
                )}
              </p>
            ) : (
              <p>
                {t("Call or email us with a few details about what you need. We can help you compare options and understand the machine requirements.")}
              </p>
            )}
            <div className="contact-page-links">
              <ContactLink
                kind="phone"
                label={t("CALL OUR TEAM")}
                value="0334 740 7242"
                href="tel:+923347407242"
              />
              <ContactLink
                kind="email"
                label={t("EMAIL US")}
                value="info@mdsengineeringworks.com"
                href={`mailto:info@mdsengineeringworks.com?subject=${encodeURIComponent(enquirySubject)}`}
              />
              <ContactLink
                kind="chat"
                label={t("MESSAGE US ON WHATSAPP")}
                value={t("Chat with the MDS team")}
                href="https://wa.me/message/FOIHGPOKUSJYM1"
                external
              />
            </div>
          </div>
          <div className="location-panel">
            <iframe
              className="google-map"
              src="https://maps.google.com/maps?q=30.8147796,73.4641862&z=17&output=embed"
              title={t("Google Maps location for MDS Engineering Works in Okara")}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="location-details">
              <div>
                <span className="contact-label">{t("VISIT OUR WORKSHOP")}</span>
                <strong>{t("Lahore–Multan GT Road")}</strong>
                <span>{t("Near General Bus Stand, Okara, Pakistan")}</span>
              </div>
              <a
                className="button button--dark"
                href="https://www.google.com/maps/place/Miraj+Din+Sons+Engineering+Works+Okara+,+Punjab+Pakistan/@30.8147796,73.4616113,17z/data=!3m1!4b1!4m6!3m5!1s0x3922a7a1114bf7f1:0x820f99a0e590ebc5!8m2!3d30.8147796!4d73.4641862!16s%2Fg%2F11fv7x2v09!5m1!1e4?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noreferrer"
              >
                {t("Open in Google Maps")} <ArrowIcon diagonal />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export { HomePage, CatalogPage, ProductDetailPage, ContactPage };
