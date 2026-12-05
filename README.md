# Orbit Mart – Online Shopping Application (MERN + json-server + chatbot + 3D)
## Run locally
    npm install && npm --prefix client install
    npm run dev        # API :5000, client :3000
## Structure
- db.json: products and orders, served by json-server at /api
- server/index.js: Express, json-server, /api/checkout, /chat chatbot, serves React build
- client: React (react-scripts, no native binaries), React Three Fiber 3D hero, tilt cards, cart, chat widget
- Orders go to MongoDB when MONGO_URI is set (copy .env.example to .env), else to db.json
## Deploy to Heroku
    heroku create && git init && git add . && git commit -m init
    heroku config:set MONGO_URI=<optional atlas uri>
    git push heroku main
Heroku runs `heroku-postbuild` (builds the client) then the Procfile. Note: Heroku's disk resets on restart, so use MONGO_URI for permanent orders.
## Windows note
If `npm run dev` ever fails with "Application Control policy has blocked this file", delete `client/node_modules` and `client/package-lock.json`, then run `npm install` again. This version uses react-scripts (pure JavaScript) so no blocked native binaries are needed.
