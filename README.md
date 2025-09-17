![Version](https://img.shields.io/badge/Version-1.0-blue.svg?cacheSeconds=2592000)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Runs with Node.js](https://img.shields.io/badge/Runs%20with-Node.js-43853d.svg?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Runs with Axios](https://img.shields.io/badge/HTTP-Axios-5A29E4.svg?style=flat-square&logo=axios&logoColor=white)](https://axios-http.com/)
[![Runs with dotenv](https://img.shields.io/badge/Env-dotenv-000.svg?style=flat-square&logo=dotenv&logoColor=white)](https://www.npmjs.com/package/dotenv)
[![Runs with Threads API](https://img.shields.io/badge/Threads-API-000000.svg?style=flat-square)](https://developers.facebook.com/docs/threads)

![Facebook Automation](/assets/treads.jpg)

# Threads Automation

This project provides a simple Node.js wrapper for the **Meta Threads API**, allowing you to manage posts in Threads.  
It supports creating text posts, image posts, and publishing through containers.

## Project Structure

```
.
├── src/
│   ├── api/                # Core API functions (threadsApi.js)
│   ├── services/           # Service functions: publishText, publishImage
│   │   └── threadsService.js
│   ├── utils/              # Helper functions
│   └── index.js            # Example usage
├── assets/                 # Test images and logo
├── .env                    # Environment variables
├── package.json
└── README.md
```

## Technologies Used

- **Node.js**: JavaScript runtime for server-side applications.
- **Axios**: HTTP client for API requests.
- **dotenv**: For storing secret tokens and environment variables.
- **Threads API**: For publishing and managing posts in Threads.

## Environment Variables

Create a `.env` file in your project root:

```
THREADS_APP_ID=your_threads_app_id
THREADS_APP_SECRET=your_threads_app_secret
THREADS_USER_ID=your_threads_user_id
THREADS_SHORT_LIVED_TOKEN=your_short_lived_threads_token


```

> ⚠️ Threads API currently does **not support automatic token refresh**. Short-lived tokens need to be exchanged manually through Graph API Explorer.

## Getting a Long-Lived Token

1. Get a **short-lived token** via [Graph API Explorer](https://developers.facebook.com/tools/explorer/).
2. Exchange it for a **long-lived token** using:

```js
const longToken = await getLongLivedToken(APP_SECRET, SHORT_LIVED_TOKEN);
```

- Valid for approximately 60 days.
- After expiration, repeat the exchange process.

## Creating and Publishing Posts

Threads uses **containers** for posts:

### Create a Container

```js
const creationId = await createContainer(
  userId,
  longToken,
  "Hello from Threads!",
  "TEXT"
);
```

### Publish a Container

```js
const post = await publishContainer(userId, longToken, creationId);
console.log(post); // { id: 'post_id' }
```

### Text Post

```js
const textPost = await publishText(
  userId,
  longToken,
  "🚀 Hello from Threads API!"
);
console.log(textPost);
```

### Image Post

```js
const imgPost = await publishImage(
  userId,
  longToken,
  "🔥 New post with image!",
  "https://placebacon.net/400/300"
);
console.log(imgPost);
```

## Example Usage

```js
require("dotenv").config();
const { publishText, publishImage } = require("./services/threadsService");
const { getLongLivedToken } = require("./api/threadsApi");

const { THREADS_APP_SECRET, THREADS_USER_ID, THREADS_SHORT_LIVED_TOKEN } =
  process.env;

(async () => {
  const longToken = await getLongLivedToken(
    THREADS_APP_SECRET,
    THREADS_SHORT_LIVED_TOKEN
  );

  const textPost = await publishText(
    THREADS_USER_ID,
    longToken,
    "🚀 Hello from Threads API!"
  );
  console.log("Text post:", textPost);

  const imgPost = await publishImage(
    THREADS_USER_ID,
    longToken,
    "🐱 placebacon!",
    "https://placebacon.net/400/300"
  );
  console.log("Image post:", imgPost);
})();
```

## Notes

- Automatic **refresh of long-lived tokens** is not currently supported.
- Containers are required to publish posts with different media types.
- Make sure your account and app have passed **App Review** and have access to Threads API for production use.
