# How to Host Your Website on Vercel: A Beginner's Guide

This guide will walk you through hosting your Next.js project on Vercel. Vercel is the company that created Next.js, so it's the best and easiest place to host your specific type of project.

## Step 1: Create Accounts (If you haven't already)

1.  **GitHub Account**: Go to [github.com](https://github.com/) and sign up. This is where your code will live.
2.  **Vercel Account**: Go to [vercel.com](https://vercel.com/signup) and sign up using "Continue with GitHub". This links the two accounts, making everything much easier.

## Step 2: Push Your Code to GitHub

Since you are using VS Code, we can do this easily without typing complex commands.

1.  **Open Source Control**: Look at the left sidebar in VS Code. Click on the icon that looks like a branch diagram (or press `Ctrl+Shift+G` / `Cmd+Shift+G`).
2.  **Publish to GitHub**:
    *   If you see a blue button that says "Publish to GitHub", click it.
    *   It might ask you to sign in to GitHub. Follow the prompts to allow VS Code to access your account.
    *   Select **"Publish to GitHub public repository"** (or private if you prefer, but public is fine for personal projects).
    *   Wait a moment. Once it's done, your code is now on the internet!

*(Note: If you don't see "Publish to GitHub", it usually means you've already initialized Git. Just type a message in the "Message" box like "Initial commit", click "Commit", and then click "Sync Changes" or "Publish Branch".)*

## Step 3: Deploy to Vercel

1.  Go to your [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click the **"Add New..."** button and select **"Project"**.
3.  **Import Git Repository**:
    *   You should see a list of your GitHub repositories.
    *   Find `calculation-page` (or whatever you named your repository).
    *   Click the **"Import"** button next to it.
4.  **Configure Project**:
    *   **Framework Preset**: It should automatically detect "Next.js". Leave this as is.
    *   **Root Directory**: Leave it as `./`.
    *   **Build and Output Settings**: Leave these as default.
    *   **Environment Variables**: You don't have any secret keys yet, so you can skip this section.
5.  Click **"Deploy"**.

## Step 4: Wait and Celebrate

1.  Vercel will now "build" your website. You'll see a terminal window showing the process.
2.  Wait for about a minute.
3.  Once it's done, you'll see a big "Congratulations!" screen.
4.  Click the image of your website or the **"Visit"** button to see your live site on the internet!

## How to Update Your Website

The best part about this setup is that updating your site is automatic.

1.  Make changes to your code in VS Code.
2.  Go to the **Source Control** tab again.
3.  Type a message (e.g., "Updated transparency explanation").
4.  Click **"Commit"**.
5.  Click **"Sync Changes"** (or "Push").

Vercel will automatically detect the new code, rebuild your site, and update the live version within a minute or two.
