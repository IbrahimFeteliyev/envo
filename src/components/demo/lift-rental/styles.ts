import css from "./lift-rental.module.css";

const map = css as Readonly<Record<string, string | undefined>>;

/**
 * Class names for this demo: `s.root` → the module's `.lrRoot`.
 *
 * Every class in `lift-rental.module.css` carries an `lr` prefix. When the file
 * is compiled as a CSS module this returns the hashed name; if the bundler
 * serves it as plain CSS (the project's `turbopack.rules["*.css"]` rule
 * currently does that for `*.module.css` too), it falls back to the literal
 * prefixed name, so the page still renders correctly and nothing collides.
 */
export const s = new Proxy({} as Readonly<Record<string, string>>, {
  get(_, key) {
    if (typeof key !== "string") return undefined;
    const name = `lr${key.charAt(0).toUpperCase()}${key.slice(1)}`;
    return map[name] ?? name;
  },
});
