import Link from "next/link";
import { SITE } from "./site";

const DAY = [
  { title: "Check in", text: "Mark IN with GPS and a selfie" },
  { title: "Shelf photo", text: "Upload proof of your shelf" },
  { title: "Enter sales", text: "Add the day’s orders and submit" },
  { title: "Report low stock", text: "Send running-out products together" },
  { title: "Check out", text: "Mark OUT when your shift ends" },
];

const FEATURES = [
  {
    title: "Secure sign-up and login",
    text: "Sign up with your name, email, CNIC and mart location, then log in with your email and password. Each account is linked to one phone for added security.",
  },
  {
    title: "Home dashboard",
    text: "See your duty status, units sold today, and a sales chart across 7 days, 2 weeks, 1 month or 1 year, plus your orders, average per day and best day.",
  },
  {
    title: "GPS attendance",
    text: "Mark IN and OUT only when you are at your mart. A live map shows the mart zone and your distance from it, and a quick selfie confirms your check-in.",
  },
  {
    title: "Shelf photo proof",
    text: "After check-in, upload a photo of your shelf with optional remarks. This unlocks sales entry and the rest of the app.",
  },
  {
    title: "Daily sales",
    text: "Browse the product catalogue by brand, search by product name, blend or code, add items with one tap, adjust quantities, review your order and submit.",
  },
  {
    title: "Low stock reporting",
    text: "Spot a product running out? Select several products from the list and submit them together in one tap.",
  },
  {
    title: "Complaints and chat",
    text: "Report a problem with a title, description and optional photo. Follow replies from support in a chat thread and mark the issue resolved when it is fixed.",
  },
  {
    title: "Leave management",
    text: "Choose your dates and the days requested are calculated for you. Add a reason, send, then track the status (Pending, Approved, Declined or Cancelled), chat with the admin, or cancel while the request is pending.",
  },
  {
    title: "History and profile",
    text: "Review past sales orders and daily attendance with IN and OUT times. Your profile shows your account details, with your CNIC masked for privacy.",
  },
];

const DATA = [
  {
    what: "Name, email, CNIC and mart location",
    why: "To create your account and link you to your mart. Your CNIC is masked on your profile screen.",
  },
  {
    what: "Password",
    why: "To log you in.",
  },
  {
    what: "Precise location (GPS)",
    why: "To check that you are inside your mart’s zone when you mark IN and OUT.",
  },
  {
    what: "Photos: check-in selfie, shelf photo, complaint photo",
    why: "As proof of presence, proof of shelf condition, and to explain a complaint.",
  },
  {
    what: "Sales orders and low stock reports",
    why: "To record what you sold and which products are running out.",
  },
  {
    what: "Complaints, leave requests and chat messages",
    why: "To let you and your admin or support team follow up on each request.",
  },
  {
    what: "Device identifier",
    why: "To link your account to one phone for security.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <h1>Run your whole retail day from one app.</h1>
          <p className="lead">
            {SITE.appName} is a mobile app built for BA team members working in
            retail marts. It brings the working day into one simple app, from
            checking in to submitting the day’s sales, so you spend less time
            on paperwork and more time on the shelf.
          </p>
          <p className="audience">
            The app is for BA team members only. It is not a public shopping
            app.
          </p>

          <ol className="day" aria-label="A typical day in BA Sales">
            {DAY.map((step, i) => (
              <li key={step.title}>
                <span className="node" aria-hidden="true">
                  {i + 1}
                </span>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
          <p className="fineprint">
            If you forget to mark OUT, attendance is closed automatically at
            12:00 AM.
          </p>
        </div>
      </section>

      <section id="features" className="section">
        <div className="wrap">
          <h2>What you can do in the app</h2>
          <dl className="features">
            {FEATURES.map((f) => (
              <div key={f.title}>
                <dt>{f.title}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section why">
        <div className="wrap">
          <h2>Why BA Sales</h2>
          <ul className="why-list">
            <li>Location-verified attendance you can trust</li>
            <li>Photo proof of presence at the mart</li>
            <li>Fast order entry with smart search and brand filters</li>
            <li>One app for sales, stock, support and leave</li>
          </ul>
        </div>
      </section>

      <section id="data" className="section">
        <div className="wrap narrow">
          <h2>The information the app uses</h2>
          <p className="section-intro">
            {SITE.appName} collects only what it needs to run attendance,
            sales and support for your team.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Information</th>
                  <th scope="col">Why the app uses it</th>
                </tr>
              </thead>
              <tbody>
                {DATA.map((row) => (
                  <tr key={row.what}>
                    <th scope="row">{row.what}</th>
                    <td>{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="section-note">{SITE.dataSharing}</p>
          <p className="section-note">
            <Link href="/privacy">Read the full privacy policy</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <div className="callout">
            <h2>Want your account and data deleted?</h2>
            <p>
              You can ask {SITE.companyName} to delete your {SITE.appName}{" "}
              account and the data linked to it. The page below lists the
              steps, what is deleted and what is kept.
            </p>
            <Link href="/delete-account" className="button">
              Read the deletion steps
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
