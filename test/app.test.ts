import assert from 'node:assert/strict';
import type { Server } from 'http';
import { after, before, test } from 'node:test';
import app from '../src/app.js';

let server: Server;
let baseUrl: string;

//Most of this is just setup
// Most comments here are just stuff that Mr.Traversy is saying, I understand some of the stuff he's saying at a high level but I don't quite understand them that much
before(async () => { //Before the test this sets up our server
  await new Promise<void>((resolve, reject) => { //On a promise because running the server is asynchronous, so if there's an error it will reject from the promise and resolve if not
    server = app.listen(0, '127.0.0.1', (error?: Error) => { //0 means that it'll use the next available port
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });

  const address = server.address(); //Then we get the address

  if (!address || typeof address === 'string') {
    throw new Error('Could not determine the test server port');
  }

  baseUrl = `http://127.0.0.1:${address.port}`; //Then the base URL
});

after(() => {
  server.close(); // Then the server closes
});
// Here's the only actual test, the rest was just setup
test('GET /api/health returns a healthy response', async () => { //Just to make sure that the api/health endpoint returns a 200 response (See app.ts for context on this)
  const response = await fetch(`${baseUrl}/api/health`);

  assert.equal(response.status, 200); //I guess this is a function to check if the response.status equals 200
  assert.deepEqual(await response.json(), {
    status: 'ok', //Unsure of what this exactly does but it's the same as the previous apparently? Just tests for a "deep quality" instead
  });
});

test('GET /api/version returns the current version', async () => {
  const response = await fetch(`${baseUrl}/api/version`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    version: process.env.APP_VERSION ?? 'development',
  });
});