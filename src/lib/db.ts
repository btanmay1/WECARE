/**
 * Tiny DB abstraction for v1.
 * This is an in-memory stub that can be replaced by a real database later.
 */
export type InMemoryDB = {
  newsletter: Array<{ email: string; createdAt: string }>;
  contacts: Array<{ email: string; createdAt: string }>;
};

const memory: InMemoryDB = {
  newsletter: [],
  contacts: [],
};

/**
 * Returns the (in-memory) DB instance.
 */
export function getDb(): InMemoryDB {
  return memory;
}

