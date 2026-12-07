import type { Metadata } from "next";
import { SITE } from "../site";

export const metadata: Metadata = {
  title: "Delete your account and data",
  description: `How to ask ${SITE.companyName} to delete your ${SITE.appName} account and the data linked to it.`,
};

const mailto = `mailto:${SITE.supportEmail}?subject=${encodeURIComponent(
  `${SITE.appName} account deletion`,
)}`;

export default function DeleteAccount() {
  return (
    <main>
      <section className="hero compact">
        <div className="wrap narrow">
          <h1>Delete your {SITE.appName} account and data</h1>
          <p className="lead">
            This page is for users of the {SITE.appName} app by{" "}
            {SITE.companyName}. Follow the steps below to ask us to delete your
            account and the data linked to it.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <h2>How to request deletion</h2>
          <ol className="steps">
            {SITE.inAppDeletion && (
              <li>
                <strong>Delete from the app.</strong> Open {SITE.appName}, go
                to Profile and choose Delete account.
              </li>
            )}
            <li>
              <strong>
                {SITE.inAppDeletion ? "Or send us an email." : "Send us an email."}
              </strong>{" "}
              Write to <a href={mailto}>{SITE.supportEmail}</a> with the
              subject “{SITE.appName} account deletion”. Use the email address
              you registered with.
            </li>
            <li>
              <strong>Tell us who you are.</strong> Include your full name,
              registered email and mart location so we can confirm the
              account is yours. Do not send your password or CNIC.
            </li>
            <li>
              <strong>We delete and confirm.</strong> We delete your account
              within {SITE.deletionWindowDays} days and email you when it is
              done.
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow two-col">
          <div>
            <h2>What we delete</h2>
            <ul className="plain">
              <li>Your account and login details</li>
              <li>Your name, email, CNIC and mart assignment</li>
              <li>Your check-in selfies, shelf photos and complaint photos</li>
              <li>Your complaints, leave requests and chat messages</li>
              <li>The link between your account and your phone</li>
            </ul>
          </div>
          <div>
            <h2>What we may keep</h2>
            <ul className="plain">
              <li>
                Sales orders and attendance records needed for business,
                accounting or legal reasons, for up to {SITE.retentionYears}{" "}
                years. We keep them only for those purposes.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <div className="callout">
            <h2>Contact</h2>
            <p>
              {SITE.companyName}
              <br />
              <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>
            </p>
            <p className="fineprint">Last updated {SITE.lastUpdated}.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
