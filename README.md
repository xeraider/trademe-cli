# TradeMe CLI

A command-line application for managing auction listings using Node.js and MongoDB, with an Express API for searching similar auction items.

## Technologies Used

- Node.js
- MongoDB
- Mongoose
- Commander.js
- Express.js

## Features

- Add, find, update and remove auction listings.
- Display all auction listings.
- Search for similar listings using keywords.
- Case-insensitive title searching through a REST API.

## Installation

Clone the repository:

```bash
git clone https://github.com/xeraider/trademe-cli.git
cd trademe-cli
```

Install dependencies:

```bash
npm install
```

Ensure MongoDB is running locally.

Register the CLI:

```bash
npm link
```

## CLI Commands

| Command | Description |
|---|---|
| `trademe-cli add` | Add a listing |
| `trademe-cli find <title>` | Find a listing |
| `trademe-cli update <title>` | Update a listing |
| `trademe-cli list` | Display all listings |
| `trademe-cli remove <title>` | Remove a listing |
| `trademe-cli --help` | Display available commands |

## REST API

Start the Express server:

```bash
npm run server
```

### Search Similar Auction Items

**Method:** GET

**Endpoint:**

```text
http://localhost:3001/api/listings/search?keyword=iphone
```

Returns auction listings with titles matching the provided keyword in JSON format.

The API can be tested using Postman or a web browser.

## Database

MongoDB connection:

```text
mongodb://localhost:27017/trademecli
```

Each listing contains:

- Title
- Description
- Start price
- Reserve price

## Author

Developed by [xeraider](https://github.com/xeraider) as part of the Mission Ready Full Stack Developer programme.