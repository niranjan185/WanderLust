# WanderLust

An Express application for browsing accommodation listings, uploading property images and writing reviews. It renders EJS views, stores records in MongoDB and uses Cloudinary for media.

## Run locally

Use Node.js, npm, a development MongoDB database and a Cloudinary account. Create a local `.env` with values for these variables and keep it out of version control.

| Variable | Purpose |
| --- | --- |
| `ATLASDB_URL` | MongoDB connection string |
| `SECRET` | Random session secret |
| `CLOUD_NAME`, `CLOUD_API_KEY`, `CLOUD_API_SECRET` | Cloudinary upload configuration |

```sh
npm install
node app.js
```

Open [the listings page](http://localhost:8081/listings). Register a test account, add a listing with an image and check that the detail page displays it.

## Follow a request

[app.js](app.js) mounts the [routes](routes). The [controllers](controllers) handle listing, review and user actions. See [models](models) for persistence and [cloudConfig.js](cloudConfig.js) for upload settings.
