# Fitness Project
Welcome to our Fitness application! This is a modern platform we built for fitness enthusiasts. The goal is to provide a seamless, real-time experience to track, manage, and optimize your fitness journey, complete with an interactive AI voice assistant.

## The Tech Stack
We chose some of the best modern tools to build this project:

- **Next.js 15 & React 19** for the frontend, ensuring it's fast and up to date.
- **Convex** for our backend and database because it gives us lightning-fast real-time data synchronization.
- **Clerk** to handle user authentication smoothly and securely.
- **Tailwind CSS v4** to craft a clean, responsive, and modern user interface.
- **Vapi** to power our interactive voice AI features.

We also use TypeScript throughout the project, Svix for webhooks, and Lucide React for our icons.

## What's Inside?
When you explore the app, here are a few key features you'll notice:

- A very smooth and secure signup/login flow handled by Clerk.
- Live data updates without needing to refresh the page, thanks to Convex.
- A built-in AI voice assistant that users can interact with directly.
- A polished, responsive design that works great across all devices.

## Getting Started
If you want to run this project locally, here is what you need to do.

First, make sure you have Node.js (v18 or higher) installed, along with your preferred package manager (npm, yarn, pnpm, or bun). You will also need to create free accounts on Convex and Clerk to get your API keys.

### 1. Clone the repository and install dependencies
```bash
git clone https://github.com/your-username/fitness.git
cd fitness
npm install
```

### 2. Set up your environment variables
Create a file named `.env.local` in the root of the project. You'll need to add your Clerk and Convex keys here:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Convex credentials
CONVEX_DEPLOYMENT=your_convex_deployment
NEXT_PUBLIC_CONVEX_URL=your_convex_url
```

### 3. Start the application
You'll need two terminal windows for this part.

In the first terminal, start your Convex backend:

```bash
npx convex dev
```

In the second terminal, start the Next.js development server:

```bash
npm run dev
```

Finally, open up your browser and head over to http://localhost:3000 to see the app running.

## Project Structure
Just to help you navigate:

- The `/src` folder contains all the frontend code and Next.js routing.
- The `/convex` folder holds all our backend logic, database schemas, and API functions.
- Static assets like images and fonts live in the `/public` directory.

## License
This project is currently UNLICENSED. Feel free to explore the code!
