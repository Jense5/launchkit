# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY={{ op://Launchkit/Firebase/api-key }}
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN={{ op://Launchkit/Firebase/auth-domain }}
NEXT_PUBLIC_FIREBASE_PROJECT_ID={{ op://Launchkit/Firebase/project-id }}
FIREBASE_SERVICE_ACCOUNT_KEY={{ op://Launchkit/Firebase/service-account-key }}

# Site URL (required in production)
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# PostHog (optional in dev)
NEXT_PUBLIC_POSTHOG_KEY={{ op://Foundry/PostHog/public-key }}
POSTHOG_PERSONAL_API_KEY={{ op://Foundry/PostHog/personal-api-key }}
POSTHOG_PROJECT_ID={{ op://Foundry/PostHog/project-id }}

# Sentry (optional in dev)
NEXT_PUBLIC_SENTRY_DSN={{ op://Foundry/Sentry/web-dsn }}
