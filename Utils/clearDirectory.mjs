// Clears generated artifacts before a fresh run (invoked by the `clear` npm script).
import fsExtra from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

const clear = async (relativePath) => {
  const target = path.join(projectRoot, relativePath);
  try {
    await fsExtra.emptyDir(target);
    console.log(`${target} ==> cleared`);
  } catch (err) {
    console.log(err);
  }
};

await clear('Screenshots');
await clear('test-results');
