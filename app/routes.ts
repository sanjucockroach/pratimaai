import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("services", "routes/services.tsx"),
  route("work", "routes/work.tsx"),
  route("about", "routes/about.tsx"),
  route("about/ceo", "routes/about.ceo.tsx"),
  route("about/cto", "routes/about.cto.tsx"),
  route("contact", "routes/contact.tsx"),
  route("blog", "routes/blog.tsx"),
  route("blog/:slug", "routes/blog.$slug.tsx"),
  route("admin", "routes/admin.tsx"),
] satisfies RouteConfig;
