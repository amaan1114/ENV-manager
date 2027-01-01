# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Solo developers, students, and DevOps/backend developers who manage `.env` files for their applications and need servers or CI to load secrets safely. They work in an editor and terminal, and open the dashboard to set up projects, add secrets and create machine identities.

## Product Purpose

Keynest stores application secrets per project and environment, and a Node.js SDK loads them into `process.env` at startup. Success: a developer goes from a local `.env` file to an app that loads its secrets through a machine identity.

## Positioning

Each environment has its own RSA key pair. Values are encrypted in the browser with the public key; the private key is shown once, is not stored by Keynest, and decryption happens inside the developer's application.

## Operating Context

Sign-in and registration both go through Kael (OpenID Connect). Flow: create a project, create an environment and save its private key, add secrets, create a machine identity, call `loadEnv` from the SDK.

## Capabilities and Constraints

- Projects, environments, secrets (add, replace, delete), machine identities (create, revoke).
- Secret values are never returned in plain text. The key pair is generated and values are encrypted in the browser, so the server never receives plain values or private keys. Key names are stored in plain text.
- Encryption: RSA-4096 OAEP wraps a per-value AES-256-GCM key.
- Machine tokens last 15 minutes. User sessions last one hour.
- No team accounts or sharing between people. No audit log. No pricing or billing.
- The SDK is not yet on npm; the npm name `keynest` belongs to another library.

## Brand Commitments

Name: Keynest. Logo: `public/keynest-logo.png` (white bird carrying a gold key into a nest, on near-black navy). Dark near-black ground, white and neutral type, restrained purple and gold accents. No excessive gradients, glows or glassmorphism.

## Evidence on Hand

The working dashboard and SDK. No customers, testimonials, benchmarks, certifications or social accounts.

## Product Principles

- Claim only what the encryption and backend actually do.
- Show one-time credentials clearly and only once.
- Developer integration should take a few lines.
