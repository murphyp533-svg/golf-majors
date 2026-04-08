# Golf Major Championship Results

## Deploy to Netlify via GitHub (required for functions to work)

### Step 1 — Push to GitHub
1. Create a free account at **github.com**
2. Click **New repository**, name it `golf-majors`, make it Public, click **Create repository**
3. On the next screen, click **"uploading an existing file"**
4. Unzip this folder. Drag ALL files into the GitHub uploader — the structure must be:
   ```
   netlify.toml
   public/
     index.html
   netlify/
     functions/
       wiki.mjs
   ```
5. Click **Commit changes**

### Step 2 — Deploy on Netlify
1. Go to **netlify.com** → Sign up free → **Add new site → Import an existing project**
2. Click **GitHub** and authorize Netlify
3. Select your `golf-majors` repository
4. Build settings are auto-detected from `netlify.toml`. Leave everything as-is.
5. Click **Deploy site**

Your site will be live in ~30 seconds at a URL like `https://golf-majors-abc123.netlify.app`

---

## How it works
- The frontend (`public/index.html`) calls `/.netlify/functions/wiki?name=Tiger+Woods`
- The serverless function (`netlify/functions/wiki.mjs`) fetches Wikipedia server-side
- Wikipedia's HTML is returned to the browser, the major results table is extracted and displayed with the original color coding preserved
