// The pictures put inside the planets, kept in this browser (IndexedDB holds full-size pictures; localStorage cannot).
const STORE = 'pictures';

function open() {
  return new Promise((done, fail) => {
    const ask = indexedDB.open('narcannet-planets', 1);
    ask.onupgradeneeded = () => ask.result.createObjectStore(STORE);
    ask.onsuccess = () => done(ask.result);
    ask.onerror = () => fail(ask.error);
  });
}

async function run(mode, work) {
  const db = await open();
  try {
    return await new Promise((done, fail) => {
      const ask = work(db.transaction(STORE, mode).objectStore(STORE));
      ask.onsuccess = () => done(ask.result);
      ask.onerror = () => fail(ask.error);
    });
  } finally { db.close(); }
}

export const readPicture = async i => run('readonly', store => store.get(i));
/** Keep a picture for planet i, or take it away with null. */
export const savePicture = async (i, file) => run('readwrite', store => (file ? store.put(file, i) : store.delete(i)));
