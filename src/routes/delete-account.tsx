import { createFileRoute } from "@tanstack/react-router";

import { LegalLayout } from "@/components/site/LegalLayout";

const TITLE = "Delete Your Foocus Account";
const DESCRIPTION =
  "How to permanently delete your Foocus account and what happens to your data when you do.";

export const Route = createFileRoute("/delete-account")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/delete-account" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/delete-account" }],
  }),
  component: DeleteAccountPage,
});

function DeleteAccountPage() {
  return (
    <LegalLayout
      title="Delete Your Foocus Account"
      updated={new Date("2026-09-08").toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })}
      intro="Delete your signed-in Foocus account from Settings in the app, or request deletion by email."
      relatedLabel="Privacy Policy"
      relatedHref="/privacy"
      sections={[
        {
          id: "how-to-request",
          heading: "Delete your account in Foocus",
          body: (
            <ul>
              <li>Open Foocus and go to Settings.</li>
              <li>Select Delete account and follow the in-app confirmation.</li>
            </ul>
          ),
        },
        {
          id: "email-request",
          heading: "Request deletion by email",
          body: (
            <p>
              You can also email us at{" "}
              <a className="text-primary underline" href="mailto:foocus.app@gmail.com">
                foocus.app@gmail.com
              </a>{" "}
              from the email address associated with your Foocus account. State that you want your
              account and associated data deleted. If you cannot access that email address, include
              information that helps us verify account ownership.
            </p>
          ),
        },
        {
          id: "local-data",
          heading: "If you use Foocus without signing in",
          body: (
            <p>
              When you skip Google sign-in, your data is stored locally on your device and is not
              associated with a Foocus account. Account deletion applies to signed-in accounts.
            </p>
          ),
        },
        {
          id: "what-gets-deleted",
          heading: "What gets deleted",
          body: (
            <ul>
              <li>Your account profile and authentication record.</li>
              <li>Tasks, groups, and any content you created inside the app.</li>
              <li>Assistant conversation history used to create tasks.</li>
              <li>Usage signals such as completion history, streaks, and analytics figures.</li>
              <li>Subscription entitlement information tied to your account.</li>
            </ul>
          ),
        },
        {
          id: "what-we-may-retain",
          heading: "What we may retain",
          body: (
            <p>
              We will delete your account and associated personal data as requested, but we may
              need to keep certain information for legitimate legal, security, fraud-prevention, or
              operational purposes. For example, we may retain billing records or transaction logs if
              required by applicable law, or anonymised data that cannot reasonably be used to
              identify you.
            </p>
          ),
        },
        {
          id: "processing-time",
          heading: "What happens to your data",
          body: (
            <p>
              We will process your deletion request and permanently delete your account and
              associated personal data, subject to any data we are legally required to retain.
            </p>
          ),
        },
        {
          id: "app-store-subscriptions",
          heading: "App store subscriptions",
          body: (
            <p>
              Deleting your Foocus account does not automatically cancel a subscription purchased
              through the Apple App Store or Google Play Store. To stop future charges, cancel your
              subscription directly in the store where you bought it before requesting account
              deletion.
            </p>
          ),
        },
        {
          id: "need-help",
          heading: "Need help?",
          body: (
            <p>
              If you have questions about deleting your account or what data we hold, contact us at{" "}
              <a className="text-primary underline" href="mailto:foocus.app@gmail.com">
                foocus.app@gmail.com
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
