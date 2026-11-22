import css from "./language-school.module.css";

const map = css as Readonly<Record<string, string | undefined>>;

/**
 * Class names for this demo: `s.root` → `.lsRoot` in `language-school.module.css`.
 *
 * Every class, keyframe and custom property in the stylesheet carries an `ls`
 * prefix. Compiled as a CSS module this returns the hashed name; if the bundler
 * serves the file as plain CSS (the project's `turbopack.rules["*.css"]` rule
 * currently does that for `*.module.css` too), it falls back to the literal
 * prefixed name, so the page renders the same and nothing collides.
 */
export const s = new Proxy({} as Readonly<Record<string, string>>, {
  get(_, key) {
    if (typeof key !== "string") return undefined;
    const name = `ls${key.charAt(0).toUpperCase()}${key.slice(1)}`;
    return map[name] ?? name;
  },
});
