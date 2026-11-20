import type { LocaleContent } from "../types";
import { posts } from "./posts";
import { projects } from "./projects";
import { services } from "./services";
import { postCategories, team } from "./team";

const content: LocaleContent = { services, projects, posts, team, postCategories };

export default content;
