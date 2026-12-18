import test from 'node:test';
import assert from 'node:assert/strict';
import { portfolioData } from '../data/portfolioData';
import {
  buildCvDocument,
  filterProjects,
  formatPomodoroClock,
  getAmbiencePreset,
  hasFormErrors,
  validateContactForm,
} from './portfolioLogic';

test('filterProjects returns all projects for All and filters accurately by discipline', () => {
  const all = filterProjects(portfolioData.moreProjects, 'All');
  assert.equal(all.length, 3);

  const uiux = filterProjects(portfolioData.moreProjects, 'UI/UX Design');
  assert.equal(uiux.length, 1);
  assert.equal(uiux[0].category, 'UI/UX Design');

  const web = filterProjects(portfolioData.moreProjects, 'Web Dev');
  assert.equal(web.length, 1);
  assert.equal(web[0].category, 'Web Dev');

  const robotics = filterProjects(portfolioData.moreProjects, 'Robotics');
  assert.equal(robotics.length, 1);
  assert.equal(robotics[0].category, 'Robotics');
});

test('validateContactForm catches empty and invalid inputs and accepts valid submissions', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: '',
    projectType: 'UI/UX Design',
    message: '',
  });
  assert.equal(hasFormErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const badEmailErrors = validateContactForm({
    name: 'Budi Santoso',
    email: 'not-an-email',
    projectType: 'Robotics / IoT',
    message: 'Need an ESP32 telemetry prototype for our lab.',
  });
  assert.equal(hasFormErrors(badEmailErrors), true);
  assert.ok(badEmailErrors.email);
  assert.equal(badEmailErrors.name, undefined);

  const validErrors = validateContactForm({
    name: 'Nadia Putri',
    email: 'nadia@example.com',
    projectType: 'Web Development',
    message: 'We would love to collaborate on a custom web dashboard.',
  });
  assert.equal(hasFormErrors(validErrors), false);
});

test('formatPomodoroClock formats seconds safely with leading zeros', () => {
  assert.equal(formatPomodoroClock(1500), '25:00');
  assert.equal(formatPomodoroClock(65), '01:05');
  assert.equal(formatPomodoroClock(0), '00:00');
  assert.equal(formatPomodoroClock(-12), '00:00');
});

test('getAmbiencePreset returns authentic Javanese weton and time metadata for each mode', () => {
  const malam = getAmbiencePreset('Malam');
  assert.equal(malam.mode, 'Malam');
  assert.ok(malam.wetonLabel.length > 0);
  assert.ok(malam.neptu > 0);

  const hujan = getAmbiencePreset('Hujan');
  assert.equal(hujan.mode, 'Hujan');
});

test('buildCvDocument generates structured plain-text CV with profile, skills, and featured work', () => {
  const cv = buildCvDocument(
    portfolioData.profile.fullName,
    portfolioData.profile.cvSummary.headline,
    portfolioData.profile.cvSummary.email,
    portfolioData.profile.aboutLead,
    portfolioData.skillPillars,
    portfolioData.featuredProject,
    portfolioData.moreProjects
  );
  assert.match(cv, /ARYA RANDANI/);
  assert.match(cv, /Ruang Fokus/);
  assert.match(cv, /Robotics Engineering/);
});
