# AI App Builder - Setup Guide

This guide will help you set up the AI App Builder project with NVIDIA NIM and Supabase.

## Prerequisites

- Node.js (v18 or higher)
- pnpm or npm
- A MySQL-compatible database (e.g., TiDB, MySQL)
- An NVIDIA Developer account for NIM API access
- A Supabase account for backend services

## Step 1: Environment Configuration

1.  Copy the `ENV_TEMPLATE.txt` file to a new file named `.env`:
    ```bash
    cp ENV_TEMPLATE.txt .env
    ```
2.  Open the `.env` file and fill in the required values:
    - **`DATABASE_URL`**: Your MySQL/TiDB connection string.
    - **`NVIDIA_API_KEY`**: Your NVIDIA NIM API key.
    - **`SUPABASE_URL`** and **`SUPABASE_ANON_KEY`**: Your Supabase project credentials.

## Step 2: Database Migration

The project uses Drizzle ORM for database management. Run the following commands to set up your database schema:

```bash
# Generate migrations
pnpm drizzle-kit generate:mysql

# Apply migrations to the database
pnpm drizzle-kit push:mysql
```

## Step 3: Install Dependencies

Install the project dependencies using pnpm:

```bash
pnpm install
```

## Step 4: Running the Project

Start the development server:

```bash
pnpm dev
```

The application should now be running at `http://localhost:5173`.

## Step 5: Verification

- **NVIDIA NIM**: Try generating a new app from the dashboard to verify the NIM integration.
- **Supabase**: Check the Supabase dashboard to ensure that user data and project configurations are being correctly persisted.
- **Database**: Verify that the `projects`, `messages`, and `users` tables are correctly created in your MySQL/TiDB database.

## Troubleshooting

- **API Errors**: Ensure your `NVIDIA_API_KEY` is valid and has sufficient credits.
- **Database Connection**: Double-check your `DATABASE_URL` for any typos or firewall restrictions.
- **Supabase Connection**: Verify that your Supabase project is active and the credentials are correct.
