import { index, route } from "@react-router/dev/routes";

export default [
  index("./routes/home.jsx"),
  route("about", "./routes/about.jsx"),
  route("services", "./routes/services.jsx"),
  route("web-development", "./routes/web-development.jsx"),
  route("software-solutions", "./routes/software-solutions.jsx"),
  route("digital-solutions", "./routes/digital-solutions.jsx"),
  route("work", "./routes/work.jsx"),
  route("case-studies", "./routes/case-studies.jsx"),
  route("process", "./routes/process.jsx"),
  route("careers", "./routes/careers.jsx"),
  route("faqs", "./routes/faqs.jsx"),
  route("contact", "./routes/contact.jsx"),
];
