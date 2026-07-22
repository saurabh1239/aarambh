import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import type { AdminPropertyStore, Property } from "@/types";

const storePath = path.join(process.cwd(), "data", "admin-properties.json");

const defaultStore: AdminPropertyStore = {
  created: [],
  overrides: {},
  deletedIds: []
};

async function ensureStoreFile() {
  await mkdir(path.dirname(storePath), { recursive: true });

  try {
    await readFile(storePath, "utf8");
  } catch {
    await writeAdminStore(defaultStore);
  }
}

export async function readAdminStore(): Promise<AdminPropertyStore> {
  await ensureStoreFile();

  try {
    const raw = await readFile(storePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<AdminPropertyStore>;

    return {
      created: parsed.created ?? [],
      overrides: parsed.overrides ?? {},
      deletedIds: parsed.deletedIds ?? []
    };
  } catch {
    return defaultStore;
  }
}

export async function writeAdminStore(store: AdminPropertyStore) {
  await mkdir(path.dirname(storePath), { recursive: true });
  await writeFile(storePath, `${JSON.stringify(store, null, 2)}\n`, "utf8");
}

export async function upsertProperty(property: Property) {
  const store = await readAdminStore();
  const createdIndex = store.created.findIndex((item) => item.id === property.id);

  if (createdIndex >= 0) {
    store.created[createdIndex] = property;
  } else {
    store.overrides[property.id] = property;
  }

  store.deletedIds = store.deletedIds.filter((id) => id !== property.id);
  await writeAdminStore(store);
  return property;
}

export async function createProperty(property: Property) {
  const store = await readAdminStore();
  const withoutDuplicate = store.created.filter((item) => item.id !== property.id);
  await writeAdminStore({
    ...store,
    created: [property, ...withoutDuplicate],
    deletedIds: store.deletedIds.filter((id) => id !== property.id)
  });
  return property;
}

export async function deleteProperty(id: string) {
  const store = await readAdminStore();

  await writeAdminStore({
    created: store.created.filter((item) => item.id !== id),
    overrides: Object.fromEntries(
      Object.entries(store.overrides).filter(([propertyId]) => propertyId !== id)
    ),
    deletedIds: Array.from(new Set([...store.deletedIds, id]))
  });
}
