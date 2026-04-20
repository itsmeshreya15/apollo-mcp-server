import { callApollo } from "./utils/api";

export async function peopleSearch(input: any) {
  return await callApollo("mixed_people/search", input);
}

export async function organizationSearch(input: any) {
  return await callApollo("organizations/search", input);
}

export async function peopleEnrichment(input: any) {
  return await callApollo("people/enrich", input);
}

export async function organizationEnrichment(input: any) {
  return await callApollo("organizations/enrich", input);
}

export async function organizationJobPostings(input: any) {
  return await callApollo("organizations/job_postings", input);
}

export async function employeesOfCompany(input: any) {
  return await callApollo("organizations/employees", input);
}

export async function getPersonEmail(input: any) {
  return await callApollo("people/email", input);
}

export async function contactsSearch(input: any) {
  return await callApollo("contacts/search", input);
}