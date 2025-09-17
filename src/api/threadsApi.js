require("dotenv").config();
const axios = require("axios");

const THREADS_API = "https://graph.threads.net/v1.0";

// === Получить долгоживущий токен ===
async function getLongLivedToken(appSecret, shortLivedToken) {
  try {
    const res = await axios.get(`${THREADS_API}/access_token`, {
      params: {
        grant_type: "th_exchange_token", // именно для Threads
        client_secret: appSecret,
        access_token: shortLivedToken,
      },
    });
    return res.data.access_token;
  } catch (err) {
    console.error(
      "Error in getLongLivedToken:",
      err.response?.data || err.message
    );
    return null;
  }
}

// === Создать контейнер поста ===
async function createContainer(
  userId,
  accessToken,
  text,
  mediaType = "TEXT",
  mediaUrl = null
) {
  try {
    const body = { media_type: mediaType, access_token: accessToken };
    if (text) body.text = text;
    if (mediaUrl) {
      if (mediaType === "IMAGE") body.image_url = mediaUrl;
      if (mediaType === "VIDEO") body.video_url = mediaUrl;
    }

    const res = await axios.post(`${THREADS_API}/${userId}/threads`, body);
    return res.data.id; // creation_id
  } catch (err) {
    console.error(
      "Error in createContainer:",
      err.response?.data || err.message
    );
    return null;
  }
}

// === Опубликовать контейнер ===
async function publishContainer(userId, accessToken, creationId) {
  try {
    const res = await axios.post(`${THREADS_API}/${userId}/threads_publish`, {
      creation_id: creationId,
      access_token: accessToken,
    });
    return res.data; // { id: 'post_id' }
  } catch (err) {
    console.error(
      "Error in publishContainer:",
      err.response?.data || err.message
    );
    return null;
  }
}

module.exports = {
  getLongLivedToken,
  createContainer,
  publishContainer,
};
