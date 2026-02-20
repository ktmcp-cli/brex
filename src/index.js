import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { getConfig, setConfig, isConfigured } from './config.js';
import { searchCompanyByName, searchCompanyByNumber, deepSearchByName, deepSearchByNumber, deepSearchByLEI, deepSearchByISIN, getCompanyDetails, getCompanyAnnouncement, listMonitoredCompanies, registerMonitoring, unregisterMonitoring, getChangeTypes, listNotifications, registerNotification, unregisterNotification } from './api.js';

const program = new Command();

program
  .name('brex')
  .description('CLI for Brex KYC API - retrieve company data and monitor business registers')
  .version('1.0.0');

// Config command
const config = program.command('config');
config.command('set')
  .description('Configure API credentials')
  .option('--api-key <key>', 'Brex/Kompany API Key')
  .action((opts) => {
    if (opts.apiKey) setConfig('apiKey', opts.apiKey);
    console.log(chalk.green('✓ Configuration saved'));
  });

config.command('show')
  .description('Show current configuration')
  .action(() => {
    const key = getConfig('apiKey');
    console.log(chalk.bold('Current config:'));
    console.log(`  API Key: ${key ? chalk.green('****' + key.slice(-6)) : chalk.red('not set')}`);
  });

// Search commands
const search = program.command('search').description('Search for companies');

search.command('name <country> <name>')
  .description('Search company by name')
  .action(async (country, name) => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Searching...').start();
    try {
      const data = await searchCompanyByName(country, name);
      spinner.succeed('Search complete');
      if (!data || data.length === 0) return console.log(chalk.yellow('No companies found'));
      data.forEach(co => {
        console.log(`${chalk.cyan(co.id || co.companyId)} | ${chalk.bold(co.name)} | ${co.country} | ${co.status || 'N/A'}`);
      });
    } catch (e) {
      spinner.fail('Search failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

search.command('number <country> <number>')
  .description('Search company by registration number')
  .action(async (country, number) => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Searching...').start();
    try {
      const data = await searchCompanyByNumber(country, number);
      spinner.succeed('Search complete');
      console.log(JSON.stringify(data, null, 2));
    } catch (e) {
      spinner.fail('Search failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

// Deep Search commands
const deepsearch = program.command('deepsearch').description('Deep search for companies');

deepsearch.command('name <country> <name>')
  .description('Deep search by company name')
  .action(async (country, name) => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Deep searching...').start();
    try {
      const data = await deepSearchByName(country, name);
      spinner.succeed('Deep search complete');
      console.log(JSON.stringify(data, null, 2));
    } catch (e) {
      spinner.fail('Deep search failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

deepsearch.command('number <country> <number>')
  .description('Deep search by registration number')
  .action(async (country, number) => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Deep searching...').start();
    try {
      const data = await deepSearchByNumber(country, number);
      spinner.succeed('Deep search complete');
      console.log(JSON.stringify(data, null, 2));
    } catch (e) {
      spinner.fail('Deep search failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

deepsearch.command('lei <lei>')
  .description('Deep search by LEI (Legal Entity Identifier)')
  .action(async (lei) => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Deep searching...').start();
    try {
      const data = await deepSearchByLEI(lei);
      spinner.succeed('Deep search complete');
      console.log(JSON.stringify(data, null, 2));
    } catch (e) {
      spinner.fail('Deep search failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

deepsearch.command('isin <isin>')
  .description('Deep search by ISIN')
  .action(async (isin) => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Deep searching...').start();
    try {
      const data = await deepSearchByISIN(isin);
      spinner.succeed('Deep search complete');
      console.log(JSON.stringify(data, null, 2));
    } catch (e) {
      spinner.fail('Deep search failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

// Company commands
program.command('company <id>')
  .description('Get company details by ID')
  .action(async (id) => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Fetching company...').start();
    try {
      const data = await getCompanyDetails(id);
      spinner.succeed('Company details');
      console.log(JSON.stringify(data, null, 2));
    } catch (e) {
      spinner.fail('Failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

program.command('announcement <id>')
  .description('Get company announcements')
  .action(async (id) => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Fetching announcements...').start();
    try {
      const data = await getCompanyAnnouncement(id);
      spinner.succeed('Announcements fetched');
      console.log(JSON.stringify(data, null, 2));
    } catch (e) {
      spinner.fail('Failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

// Monitoring commands
const monitor = program.command('monitor').description('Monitor companies for changes');

monitor.command('list')
  .description('List monitored companies')
  .action(async () => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Fetching monitored companies...').start();
    try {
      const data = await listMonitoredCompanies();
      spinner.succeed('Monitored companies');
      if (!data || data.length === 0) return console.log(chalk.yellow('No monitored companies'));
      data.forEach(co => {
        console.log(`${chalk.cyan(co.id)} | ${chalk.bold(co.name || 'N/A')}`);
      });
    } catch (e) {
      spinner.fail('Failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

monitor.command('register <companyId>')
  .description('Register company for monitoring')
  .action(async (companyId) => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Registering for monitoring...').start();
    try {
      const data = await registerMonitoring(companyId);
      spinner.succeed('Monitoring registered');
      console.log(chalk.green(`Registered: ${companyId}`));
    } catch (e) {
      spinner.fail('Failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

monitor.command('unregister <companyId>')
  .description('Unregister company from monitoring')
  .action(async (companyId) => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Unregistering...').start();
    try {
      const data = await unregisterMonitoring(companyId);
      spinner.succeed('Monitoring unregistered');
      console.log(chalk.green(`Unregistered: ${companyId}`));
    } catch (e) {
      spinner.fail('Failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

monitor.command('change-types')
  .description('List available change types')
  .action(async () => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Fetching change types...').start();
    try {
      const data = await getChangeTypes();
      spinner.succeed('Change types');
      console.log(JSON.stringify(data, null, 2));
    } catch (e) {
      spinner.fail('Failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

// Notifications commands
const notify = program.command('notify').description('Manage notifications');

notify.command('list')
  .description('List notifications')
  .action(async () => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Fetching notifications...').start();
    try {
      const data = await listNotifications();
      spinner.succeed('Notifications fetched');
      if (!data || data.length === 0) return console.log(chalk.yellow('No notifications'));
      console.log(JSON.stringify(data, null, 2));
    } catch (e) {
      spinner.fail('Failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

notify.command('register <companyId>')
  .description('Register for notifications')
  .action(async (companyId) => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Registering for notifications...').start();
    try {
      const data = await registerNotification(companyId);
      spinner.succeed('Notification registered');
      console.log(chalk.green(`Registered: ${companyId}`));
    } catch (e) {
      spinner.fail('Failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

notify.command('unregister <companyId>')
  .description('Unregister from notifications')
  .action(async (companyId) => {
    if (!isConfigured()) return console.error(chalk.red('Run: brex config set --api-key KEY'));
    const spinner = ora('Unregistering...').start();
    try {
      const data = await unregisterNotification(companyId);
      spinner.succeed('Notification unregistered');
      console.log(chalk.green(`Unregistered: ${companyId}`));
    } catch (e) {
      spinner.fail('Failed');
      console.error(chalk.red(e.response?.data?.message || e.message));
    }
  });

program.parse(process.argv);
