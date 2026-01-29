import app, { setupApp } from "../server/index";

export default async function handler(req: any, res: any) {
    // Ensure the app is set up before handling the request
    await setupApp();
    // Pass the request to the Express app
    app(req, res);
}
