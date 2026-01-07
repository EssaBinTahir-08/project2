# cPanel Deployment Guide

This guide explains how to deploy your Crypto Prediction App (Backend + Frontend) to a standard cPanel hosting environment.

## Prerequisites
*   cPanel access with "Setup Python App" feature.
*   Access to File Manager or FTP.

---

## Part 1: Deploy Backend (FastAPI)

1.  **Prepare Files**:
    *   Ensure `passenger_wsgi.py` exists in your `Crypred1/Crypred1/` folder (I created this for you).
    *   Ensure `requirements.txt` includes `a2wsgi` (I added this).

2.  **Upload Code**:
    *   Go to **cPanel File Manager**.
    *   Create a folder named `api` (or `backend`) outside of `public_html` (e.g., `/home/username/api`).
    *   Upload all contents of `Crypred1/Crypred1/` into this folder.

3.  **Setup Python App**:
    *   In cPanel, go to **Setup Python App**.
    *   Click **Create Application**.
    *   **Python Version**: Recommended 3.11 (match your local env if possible).
    *   **Application Root**: `api` (the folder you created).
    *   **Application URL**: `api` (e.g., `yourdomain.com/api`).
    *   **Application Startup File**: `passenger_wsgi.py`
    *   **Application Entry Point**: `application`
    *   Click **Create**.

4.  **Install Dependencies**:
    *   Once created, the usage command will appear (e.g., `source /virtualenv/...`).
    *   Copy that command to enter the virtual environment in the **Terminal** or SSH.
    *   Run: `pip install -r requirements.txt` (inside the `api` folder).
    *   *Note: Installing TensorFlow/certain libs might require significant memory. If it fails, ask your host.*

5.  **Restart**:
    *   Go back to **Setup Python App** and click **Restart**.
    *   Test: Visit `yourdomain.com/api/api/predict/eth` (Passenger often keeps the URL prefix, so check the path). You might need to adjust `api.py` root path or the "Application URL" in cPanel.

---

## Part 2: Deploy Frontend (React)

1.  **Build the Project**:
    *   On your local machine, run:
        ```bash
        cd cyber-alpha-trade-main
        npm run build
        ```
    *   This creates a `dist` folder.

2.  **Configure API URL**:
    *   Before building, ensure your `.env` or build environment points to your new cPanel Backend URL.
    *   Open `.env` (create if needed) and set:
        ```
        VITE_API_URL=https://yourdomain.com/api
        ```
    *   Run `npm run build` *after* setting this.

3.  **Upload to cPanel**:
    *   Go to **cPanel File Manager** -> `public_html`.
    *   Upload the **contents** of the `dist` folder here.
    *   Ensure the `.htaccess` file (which I created in `public`) is also uploaded. This fixes page refreshes.

---

## Part 3: Troubleshooting

*   **API 404 Not Found**: cPanel Passenger apps are served at the "Application URL". If you set it to `api`, your root is `domain.com/api`. Since your FastAPI routes start with `/api/...`, the full path is `domain.com/api/api/...`.
    *   *Fix*: Either change cPanel App URL to `/` (subdomain recommended, e.g., `api.yourdomain.com`) OR update `api.py` routes.
*   **White Screen on Frontend**: Check the browser console. If it says 404 for JS files, make sure you uploaded the *contents* of `dist` directly to `public_html`, not the folder `dist` itself.
*   **Backend Errors**: Check the `stderr.log` in your `api` folder on cPanel.
