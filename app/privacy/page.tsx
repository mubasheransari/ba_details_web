import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "../site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How the ${SITE.appName} app by ${SITE.companyName} collects, uses, shares and deletes your data.`,
};

export default function PrivacyPolicy() {
  return (
    <main>
      <section className="hero compact">
        <div className="wrap narrow">
          <h1>{SITE.appName} privacy policy</h1>
          <p className="lead">
            This policy explains what the {SITE.appName} app (package{" "}
            {SITE.packageName}), published on Google Play by {SITE.companyName},
            collects, why, and what you can do about it. The app is for BA team
            members working in retail marts.
          </p>
          <p className="fineprint">Last updated {SITE.lastUpdated}.</p>
        </div>
      </section>

      <div className="wrap narrow policy">
        <h2>Information we collect</h2>
        <h3>Information you give us</h3>
        <ul>
          <li>Name, email address, CNIC and mart location when you sign up</li>
          <li>Password, used to log you in</li>
          <li>Sales orders and low stock reports</li>
          <li>Complaints, leave requests, their reasons and chat messages</li>
          <li>Shelf photo remarks</li>
        </ul>
        <h3>Location</h3>
        <p>
          The app uses your precise GPS location to show your distance from
          your mart and to check that you are inside the mart zone when you
          mark IN or OUT. It is stored with your attendance records as needed
          to verify them.
        </p>
        <h3>Camera and photos</h3>
        <p>
          The app collects your check-in selfie, your shelf photo and any photo
          you attach to a complaint. The selfie confirms your check-in.
        </p>
        <h3>Device and activity information</h3>
        <p>
          We collect a device identifier to link your account to one phone, and
          attendance times (IN and OUT).
        </p>

        <h2>How we use your information</h2>
        <ul>
          <li>To create and secure your account</li>
          <li>To verify and record attendance</li>
          <li>To record sales and report low stock</li>
          <li>To handle complaints and leave requests</li>
          <li>To show your dashboard and history</li>
        </ul>
        <p>We do not sell your personal data or use it for advertising.</p>

        <h2>Who we share it with</h2>
        <p>{SITE.dataSharing}</p>
        <p>
          We may also disclose information when the law requires it. Service
          providers may use the data only to provide their service to the app.
        </p>

        <h2>Permissions</h2>
        <p>
          The app asks for location and camera access. You can turn either off
          in your phone settings, but attendance and photo proof will not work,
          and sales entry stays locked until check-in is complete.
        </p>

        <h2>Security</h2>
        <p>
          Access to your account needs your email and password, each account is
          linked to one phone, and your CNIC is masked on your profile screen.
          {SITE.encryptedInTransit &&
            " Data sent between the app and our servers is encrypted in transit."}{" "}
          No method of storage or transmission is completely secure.
        </p>

        <h2>Keeping and deleting data</h2>
        <p>
          We keep your data while your account is active. After a deletion
          request we delete your account within {SITE.deletionWindowDays} days.
          Sales orders and attendance records needed for business, accounting
          or legal reasons may be kept for up to {SITE.retentionYears} years.
          See <Link href="/delete-account">how to delete your account</Link>.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask to see, correct or delete your personal data by writing
          to the address below.
        </p>

        <h2>Children</h2>
        <p>
          {SITE.appName} is a workplace app for BA team members. It is not
          directed at children.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          When this policy changes, we post the new version on this page and
          update the date at the top.
        </p>

        <h2>Contact</h2>
        <p>
          {SITE.companyName}
          <br />
          <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>
        </p>
      </div>
    </main>
  );
}
