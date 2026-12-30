# BloodBondu – Frontend

## Project Name
**BloodBondu**

## Live Website
🌐 https://bloodbondhu-one.vercel.app

## Project Purpose
BloodBondu is a blood donation platform designed to connect blood donors with people who urgently need blood. It provides an easy-to-use interface where users can register, find donors, create blood requests, and contribute to saving lives.

## Key Features

- **User Authentication:** Secure Sign Up and Sign In functionality.
- **Role-Based Dashboards:** Dedicated dashboards for Admin, Donor, and Volunteer.
- **Find Blood Donors:** Search for donors based on blood group and location.
- **Blood Donation Requests:** Browse available blood requests and view request details.
- **Become a Donor:** Register and submit donor information.
- **Donation Management:** View and manage personal donation requests.
- **Donor Response:** Allow eligible donors to respond to blood requests.
- **Funding:** Support the platform through online donations.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **User Profile:** Manage account information and profile details.

## Technology Stack

- Next.js
- React.js
- TypeScript
- Tailwind CSS
- Shadcn UI
- Lucide React

## NPM Packages Used

The frontend uses the following core packages and UI libraries:

| Package | Purpose |
|---|---|
| `next` | React framework and application routing |
| `react` | UI development |
| `react-dom` | React DOM rendering |
| `typescript` | Type safety |
| `tailwindcss` | Styling and responsive design |
| `lucide-react` | Icons |
| `@radix-ui/*` | Accessible UI primitives used by Shadcn UI |

Additional packages are used for authentication, forms, validation, notifications, and other application functionality as configured in `package.json`.

## Getting Started

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
```

### 2. Navigate to the Frontend Directory

```bash
cd web
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file inside the `web/` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_AUTH_URL=http://localhost:8080
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_publishable_key
```

Use your actual local backend URL and public Stripe key. Never put private API secrets in frontend environment variables.

### 5. Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Production Build

To create a production build:

```bash
npm run build
```

To run the production server:

```bash
npm start
```

## Deployment

The frontend is deployed on **Vercel**.

Live URL: https://bloodbondhu-one.vercel.app

## Project Structure

```text
web/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── ...
├── .env.example
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Mission

**Your Community. Your Chance to Save a Life.**

BloodBondu aims to make blood donation easier, faster, and more accessible by connecting donors and recipients through technology.
