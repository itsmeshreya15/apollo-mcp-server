import { MCPServer } from "@mcp/sdk";
import * as apolloTools from "./apollo-tools";
import { checkAuth } from "./middleware/auth";
import dotenv from "dotenv";

dotenv.config();

const server = new MCPServer({
  name: "apollo-mcp",
  version: "1.0.0",
});

// Register tools
server.registerTool({ name: "people_enrichment", execute: apolloTools.peopleEnrichment });
server.registerTool({ name: "organization_enrichment", execute: apolloTools.organizationEnrichment });
server.registerTool({ name: "people_search", execute: apolloTools.peopleSearch });
server.registerTool({ name: "organization_search", execute: apolloTools.organizationSearch });
server.registerTool({ name: "organization_job_postings", execute: apolloTools.organizationJobPostings });
server.registerTool({ name: "employees_of_company", execute: apolloTools.employeesOfCompany });
server.registerTool({ name: "get_person_email", execute: apolloTools.getPersonEmail });
server.registerTool({ name: "contacts_search", execute: apolloTools.contactsSearch });

const port = Number(process.env.PORT || 3000);

server.start({
  http: true,
  host: "0.0.0.0",
  port,
  middleware: [checkAuth],
});

console.log(`✅ Server running on port ${port}`);