import { createFileRoute } from "@tanstack/react-router";

import { LegalLayout } from "@/components/site/LegalLayout";

const TITLE = "Privacy Policy — Foocus";
const DESCRIPTION =
  "How Foocus handles the tasks you create, the messages you send to the assistant, and the choices you have over your data.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/privacy" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated={new Date("2026-09-08").toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })}
      intro="This page explains what Foocus collects, why, and what you can ask us to do with it."
      relatedLabel="Terms of Service"
      relatedHref="/terms"
      sections={[
        {
          id: "who-we-are",
          heading: "Who we are",
          body: (
            <p>
              Foocus is an AI-assisted productivity app operated under the Foocus name. Foocus is
              based in Pakistan. You can reach us at{" "}
              <a className="text-primary underline" href="mailto:foocus.app@gmail.com">
                foocus.app@gmail.com
              </a>
              .
            </p>
          ),
        },
        {
          id: "what-we-collect",
          heading: "What we collect",
          body: (
            <ul>
              <li>
                <strong>Task content.</strong> Your tasks, categories, completion history, and
                analytics. If you skip Google sign-in, this information is stored locally on your
                device. If you sign in with Google, your account and tasks are saved with your
                account.
              </li>
              <li>
                <strong>Assistant messages.</strong> The text you send to the in-app assistant so it
                can create tasks for you.
              </li>
              <li>
                <strong>Usage signals inside the app.</strong> Completion history, streaks and the
                figures shown on the analytics screen.
              </li>
              <li>
                <strong>Account and purchase state.</strong> If you sign in with Google, we process
                the account identifier and authentication information needed to provide your account
                and save your tasks. Purchase state may also be processed when you have a
                subscription.
              </li>
            </ul>
          ),
        },
        {
          id: "how-we-use-it",
          heading: "How we use it",
          body: (
            <ul>
              <li>To show your tasks, history and analytics back to you.</li>
              <li>To let the assistant turn your messages into tasks.</li>
              <li>To apply free-plan limits and recognise an active Pro subscription.</li>
              <li>To fix problems and improve the app.</li>
            </ul>
          ),
        },
        {
          id: "service-providers",
          heading: "Service providers",
          body: (
            <p>
              Foocus relies on third parties to run parts of the service — for example an AI
              provider for the assistant and app stores for payments. The current list includes
              third-party AI services, Supabase for backend/database and authentication services,
              Vercel for website hosting, Apple App Store and Google Play for app distribution and
              subscription purchases, and RevenueCat for subscription entitlement management. We do
              not sell your data.
            </p>
          ),
        },
        {
          id: "retention",
          heading: "Retention and deletion",
          body: (
            <p>
              If you use Foocus without signing in, your app data is stored locally on your device.
              If you sign in with Google, your account and tasks are saved with your account. You
              can delete a signed-in account from Settings in the app, or request deletion by
              emailing us from the email address associated with your account. We will delete your
              account and associated personal data, subject to any data we are legally required to
              retain. Foocus does not promise a fixed retention period for backups, security logs, or
              operational records because retention may vary depending on technical, security,
              legal, and operational requirements. To request deletion, email{" "}
              <a className="text-primary underline" href="mailto:foocus.app@gmail.com">
                foocus.app@gmail.com
              </a>
              .
            </p>
          ),
        },
        {
          id: "your-rights",
          heading: "Your choices",
          body: (
            <ul>
              <li>Delete individual tasks from inside the app.</li>
              <li>Delete your signed-in account in Settings or request deletion by email.</li>
              <li>Request a copy of your data or its deletion by email.</li>
              <li>
                Depending on where you live, you may have additional rights under applicable privacy
                laws.
              </li>
            </ul>
          ),
        },
        {
          id: "children",
          heading: "Children",
          body: (
            <p>
              Foocus is not intended for children under 13, and we do not knowingly collect their
              data.
            </p>
          ),
        },
        {
          id: "changes",
          heading: "Changes to this policy",
          body: (
            <p>
              If this policy changes in a meaningful way, we will update this page and adjust the
              "last updated" date above.
            </p>
          ),
        },
      ]}
    />
  );
}
