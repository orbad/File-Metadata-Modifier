// Shared mutable game context. Modules read from it at runtime.
export const G = {
  time: 0,
  dt: 0,
  S: null, // persistent save data
  colliders: [],
  fields: {},
  shelves: {},
  convs: {},
  pads: {},
  helpers: [],
  customers: [],
  decor: {},
  icons: {},
  iconURL: {},
};
