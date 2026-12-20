import { mkdir, open } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

// All instances in this process share a lock for their resolved disk file.
const locks = new Map();
async function locked(path, operation) {
  const previous = locks.get(path) || Promise.resolve();
  const result = previous.then(operation);
  const tail = result.catch(() => {});
  locks.set(path, tail);
  try { return await result; }
  finally { if (locks.get(path) === tail) locks.delete(path); }
}

export function createFileJournal(filePath) {
  const path = resolve(filePath);
  async function withFile(operation) {
    await mkdir(dirname(path), { recursive:true });
    const file = await open(path, 'a+', 0o600);
    try { return await operation(file); }
    finally { await file.close(); }
  }
  return {
    readSnapshot() {
      return locked(path, () => withFile(async file => {
        const data = await file.readFile();
        return {position:data.length, text:data.toString('utf8')};
      }));
    },
    append(position, line) {
      return locked(path, () => withFile(async file => {
        if ((await file.stat()).size !== position) return false;
        try {
          await file.writeFile(line, 'utf8');
          await file.sync();
          return true;
        } catch (error) {
          // An unacknowledged partial write cannot poison later transactions.
          await file.truncate(position);
          await file.sync();
          throw error;
        }
      }));
    }
  };
}
