const { createContainer, publishContainer } = require("../api/threadsApi");

async function publishText(userId, accessToken, text) {
  const creationId = await createContainer(userId, accessToken, text, "TEXT");
  if (!creationId) return null;
  return await publishContainer(userId, accessToken, creationId);
}

async function publishImage(userId, accessToken, text, imageUrl) {
  const creationId = await createContainer(
    userId,
    accessToken,
    text,
    "IMAGE",
    imageUrl
  );
  if (!creationId) return null;
  return await publishContainer(userId, accessToken, creationId);
}

async function publishVideo(userId, accessToken, text, videoUrl) {
  const creationId = await createContainer(
    userId,
    accessToken,
    text,
    "VIDEO",
    videoUrl
  );
  if (!creationId) return null;
  return await publishContainer(userId, accessToken, creationId);
}

module.exports = {
  publishText,
  publishImage,
  publishVideo,
};
