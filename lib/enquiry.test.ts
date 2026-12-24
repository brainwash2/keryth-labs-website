import test from 'node:test';
import assert from 'node:assert/strict';
import { formatEnquiryBrief, validateEnquiry, type EnquiryInput } from './enquiry.ts';

const MESSAGES = {
  nameRequired: 'Please enter your name.',
  emailRequired: 'Please enter your email.',
  emailInvalid: 'Please enter a valid email.',
  messageRequired: 'Please describe your project.',
  messageTooShort: 'Please provide at least 15 characters.',
  consentRequired: 'Please confirm before preparing the brief.',
};

const VALID_INPUT: EnquiryInput = {
  name: 'Karim Benali',
  email: 'karim@example.com',
  company: 'Atlas Logistics',
  projectType: 'custom-software',
  engagementModel: 'product',
  message: 'We need an internal operations portal to track fleet dispatches and warehouse inventory.',
  consent: true,
};

test('validateEnquiry accepts complete valid input', () => {
  const result = validateEnquiry(VALID_INPUT, MESSAGES);
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('validateEnquiry catches empty required fields and invalid email', () => {
  const result = validateEnquiry(
    {
      ...VALID_INPUT,
      name: '   ',
      email: 'not-an-email',
      message: 'Short',
      consent: false,
    },
    MESSAGES
  );
  assert.equal(result.valid, false);
  assert.equal(result.errors.name, MESSAGES.nameRequired);
  assert.equal(result.errors.email, MESSAGES.emailInvalid);
  assert.equal(result.errors.message, MESSAGES.messageTooShort);
  assert.equal(result.errors.consent, MESSAGES.consentRequired);
});

test('validateEnquiry catches missing email and empty message', () => {
  const result = validateEnquiry(
    {
      ...VALID_INPUT,
      email: '',
      message: '',
    },
    MESSAGES
  );
  assert.equal(result.valid, false);
  assert.equal(result.errors.email, MESSAGES.emailRequired);
  assert.equal(result.errors.message, MESSAGES.messageRequired);
});

test('formatEnquiryBrief builds structured brief with fallback for optional company', () => {
  const brief = formatEnquiryBrief(
    { ...VALID_INPUT, company: '' },
    {
      header: 'KERYTH LABS — PROJECT ENQUIRY',
      name: 'Name',
      email: 'Email',
      company: 'Organization',
      notSpecified: 'Not specified',
      projectType: 'Project type',
      engagementModel: 'Engagement model',
      brief: 'Project summary',
    },
    'Custom software engineering',
    'Product Development'
  );
  assert.match(brief, /KERYTH LABS — PROJECT ENQUIRY/);
  assert.match(brief, /Name: Karim Benali/);
  assert.match(brief, /Organization: Not specified/);
  assert.match(brief, /Project type: Custom software engineering/);
  assert.match(brief, /Engagement model: Product Development/);
});

test('getDefaultEngagementModel keeps custom engineering enquiries undecided', async () => {
  const { getDefaultEngagementModel } = await import('./enquiry.ts');
  for (const projectType of ['custom-software', 'ai-engineering', 'automation', 'digital-product'] as const) {
    assert.equal(getDefaultEngagementModel(projectType), 'undecided');
  }
  for (const projectType of ['ecommerce', 'other'] as const) {
    assert.equal(getDefaultEngagementModel(projectType), 'focused');
  }
});
