# Guide to Setting Up NVIDIA_API_KEY Environment Variable

This guide provides detailed instructions on how to obtain and configure the `NVIDIA_API_KEY` environment variable for your development environment. Proper setup of this key is crucial for authenticating your applications with NVIDIA NIM (NVIDIA Inference Microservices) and accessing its AI capabilities.

## 1. Obtaining Your NVIDIA API Key

Before configuring the environment variable, you need to obtain an API key from the NVIDIA Developer website. Follow these steps:

1.  Navigate to the [NVIDIA NIM website](https://developer.nvidia.com/nvidia-nim).
2.  Sign in with your NVIDIA Developer account. If you don't have one, you will need to create one.
3.  Once logged in, go to your API key management section (usually found under your profile or a dedicated API services dashboard).
4.  Generate a new API key. Ensure you copy this key immediately, as it may only be shown once for security reasons.

## 2. Setting the `NVIDIA_API_KEY` Environment Variable

The method for setting environment variables varies depending on your operating system and development setup. Choose the method that best suits your environment.

### 2.1. For Local Development Environments

#### 2.1.1. Windows

**Temporary (Command Prompt/PowerShell - current session only):**

To set the variable for the current session, open Command Prompt or PowerShell and execute:

```cmd
set NVIDIA_API_KEY=YOUR_NVIDIA_API_KEY_HERE
```

```powershell
$env:NVIDIA_API_KEY="YOUR_NVIDIA_API_KEY_HERE"
```

**Permanent (System Properties):**

1.  Search for "Environment Variables" in the Windows search bar and select "Edit the system environment variables."
2.  In the System Properties window, click the "Environment Variables..." button.
3.  Under "User variables for <Your Username>" (for user-specific access) or "System variables" (for all users), click "New...".
4.  Enter `NVIDIA_API_KEY` as the variable name and paste your API key as the variable value.
5.  Click "OK" on all open windows to save the changes. You may need to restart your terminal or IDE for the changes to take effect.

#### 2.1.2. macOS and Linux

**Temporary (Bash/Zsh - current session only):**

Open your terminal and execute:

```bash
export NVIDIA_API_KEY="YOUR_NVIDIA_API_KEY_HERE"
```

**Permanent (Shell Configuration Files):**

To make the variable persistent across sessions, add the `export` command to your shell's configuration file. Common files include `~/.bashrc`, `~/.zshrc`, or `~/.profile`.

1.  Open your preferred shell configuration file in a text editor (e.g., `nano ~/.zshrc`).
2.  Add the following line to the end of the file:
    ```bash
    export NVIDIA_API_KEY="YOUR_NVIDIA_API_KEY_HERE"
    ```
3.  Save the file and exit the editor.
4.  Apply the changes by sourcing the file or restarting your terminal:
    ```bash
    source ~/.zshrc  # Or ~/.bashrc, ~/.profile
    ```

### 2.2. For Node.js Projects with `.env` Files

Many Node.js projects use `.env` files (often with libraries like `dotenv`) to manage environment variables. This is the recommended approach for this project.

1.  Create a file named `.env` in the root directory of your project (if one doesn't already exist).
2.  Add the following line to the `.env` file:
    ```
    NVIDIA_API_KEY=YOUR_NVIDIA_API_KEY_HERE
    ```
3.  **Important**: Ensure that `.env` is included in your `.gitignore` file to prevent your API key from being committed to version control.

### 2.3. For Docker or Containerized Environments

When deploying applications in Docker containers, you can pass environment variables during container creation or define them in your `Dockerfile` or `docker-compose.yml`.

**Using `docker run`:**

```bash
docker run -e NVIDIA_API_KEY="YOUR_NVIDIA_API_KEY_HERE" your-image-name
```

**Using `docker-compose.yml`:**

Add the `environment` section to your service definition:

```yaml
version: '3.8'
services:
  app:
    image: your-image-name
    environment:
      - NVIDIA_API_KEY=YOUR_NVIDIA_API_KEY_HERE
```

Alternatively, you can reference an `.env` file in your `docker-compose.yml`:

```yaml
version: '3.8'
services:
  app:
    image: your-image-name
    env_file:
      - .env
```

## 3. Verifying the Environment Variable Setup

After setting the environment variable, you can verify its configuration:

**Windows (Command Prompt/PowerShell):**

```cmd
echo %NVIDIA_API_KEY%
```

```powershell
Get-ChildItem Env:NVIDIA_API_KEY
```

**macOS/Linux (Terminal):**

```bash
echo $NVIDIA_API_KEY
```

If the setup was successful, your API key should be displayed in the terminal. If it's not, re-check the steps for your specific environment.

## References

*   [NVIDIA NIM Documentation](https://developer.nvidia.com/nvidia-nim)
*   [How to set environment variables in Windows](https://www.computerhope.com/issues/ch000549.htm)
*   [How to set environment variables in Linux](https://www.geeksforgeeks.org/how-to-set-environment-variables-in-linux/)
*   [Dotenv documentation](https://www.npmjs.com/package/dotenv)
*   [Docker environment variables](https://docs.docker.com/compose/environment-variables/)
