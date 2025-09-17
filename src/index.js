require("dotenv").config();
const { publishText, publishImage } = require("./services/threadsService");
const { getLongLivedToken } = require("./api/threadsApi");

const {
  THREADS_APP_SECRET,
  THREADS_USER_ID,
  THREADS_SHORT_LIVED_TOKEN,
  THREADS_LONG_LIVED_TOKEN,
} = process.env;

(async () => {
  try {
    // 1️⃣ Получаем долгоживущий токен (из short-lived)
    let longToken = THREADS_LONG_LIVED_TOKEN;

    //  longToken = await getLongLivedToken(
    //    THREADS_APP_SECRET,
    //    THREADS_SHORT_LIVED_TOKEN
    //  );
    //   console.log("Long-lived token:", longToken);

    // 3️⃣ Делаем текстовый пост
    const textPost = await publishText(
      THREADS_USER_ID,
      longToken,
      "🚀 Hello from Threads API!"
    );
    console.log("Text post:", textPost);

    // 4️⃣ Делаем пост с картинкой
    const imgPost = await publishImage(
      THREADS_USER_ID,
      longToken,
      "🐱 placebacon!",
      "https://placebacon.net/400/300"
    );
    console.log("Image post:", imgPost);
  } catch (err) {
    console.error("App error:", err.response?.data || err.message);
  }
})();
