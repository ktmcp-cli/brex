import axios from 'axios';
import { getConfig } from './config.js';

const BASE_URL = 'https://api.kompany.com';

function getClient() {
  const apiKey = getConfig('apiKey');
  return axios.create({
    baseURL: BASE_URL,
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    }
  });
}

// Company Search
export async function searchCompanyByName(country, name) {
  const client = getClient();
  const res = await client.get(`/api/v1/company/search/name/${country}/${encodeURIComponent(name)}`);
  return res.data;
}

export async function searchCompanyByNumber(country, number) {
  const client = getClient();
  const res = await client.get(`/api/v1/company/search/number/${country}/${encodeURIComponent(number)}`);
  return res.data;
}

// Deep Search
export async function deepSearchByName(country, name) {
  const client = getClient();
  const res = await client.get(`/api/v1/company/deepsearch/name/${country}/${encodeURIComponent(name)}`);
  return res.data;
}

export async function deepSearchByNumber(country, number) {
  const client = getClient();
  const res = await client.get(`/api/v1/company/deepsearch/number/${country}/${encodeURIComponent(number)}`);
  return res.data;
}

export async function deepSearchByLEI(lei) {
  const client = getClient();
  const res = await client.get(`/api/v1/company/deepsearch/lei/${lei}`);
  return res.data;
}

export async function deepSearchByISIN(isin) {
  const client = getClient();
  const res = await client.get(`/api/v1/company/deepsearch/isin`, { params: { isin } });
  return res.data;
}

// Company Details
export async function getCompanyDetails(id) {
  const client = getClient();
  const res = await client.get(`/api/v1/company/${id}`);
  return res.data;
}

export async function getCompanyAnnouncement(id) {
  const client = getClient();
  const res = await client.get(`/api/v1/company/announcement/${id}`);
  return res.data;
}

// Monitoring
export async function listMonitoredCompanies() {
  const client = getClient();
  const res = await client.get('/api/v1/company/monitoring/list');
  return res.data;
}

export async function registerMonitoring(companyId) {
  const client = getClient();
  const res = await client.post(`/api/v1/company/monitoring/register/${companyId}`);
  return res.data;
}

export async function unregisterMonitoring(companyId) {
  const client = getClient();
  const res = await client.post(`/api/v1/company/monitoring/unregister/${companyId}`);
  return res.data;
}

export async function getChangeTypes() {
  const client = getClient();
  const res = await client.get('/api/v1/company/monitoring/changeTypes');
  return res.data;
}

// Notifications
export async function listNotifications() {
  const client = getClient();
  const res = await client.get('/api/v1/company/notification/list');
  return res.data;
}

export async function registerNotification(companyId) {
  const client = getClient();
  const res = await client.post(`/api/v1/company/notification/register/${companyId}`);
  return res.data;
}

export async function unregisterNotification(companyId) {
  const client = getClient();
  const res = await client.post(`/api/v1/company/notification/unregister/${companyId}`);
  return res.data;
}
