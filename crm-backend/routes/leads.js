const express = require('express');
const fs = require('fs');
const path = require('path');
const auth = require('../middleware/auth');
const router = express.Router();

const LEADS_FILE = path.join(__dirname, '../data/leads.json');
const OPPS_FILE = path.join(__dirname, '../data/opportunities.json');

// Helpers
function readLeads() {
  const data = fs.readFileSync(LEADS_FILE, 'utf-8');
  return JSON.parse(data);
}

function writeLeads(leads) {
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));
}

function readOpportunities() {
  const data = fs.readFileSync(OPPS_FILE, 'utf-8');
  return JSON.parse(data);
}

function writeOpportunities(opps) {
  fs.writeFileSync(OPPS_FILE, JSON.stringify(opps, null, 2));
}

// ✅ GET Leads
router.get('/', auth(['rep', 'manager']), (req, res) => {
  const leads = readLeads();
  const role = req.user.role;
  const userId = req.user.userId;

  const visibleLeads = role === 'manager'
    ? leads
    : leads.filter(lead => lead.ownerId === userId);

  res.json(visibleLeads);
});

// ✅ CREATE Lead (Reps only)
router.post('/', auth(['rep']), (req, res) => {
  const leads = readLeads();
  const { name, email, phone } = req.body;

  const newLead = {
    id: 'l' + Date.now(),
    name,
    email,
    phone,
    status: 'New',
    ownerId: req.user.userId
  };

  leads.push(newLead);
  writeLeads(leads);

  res.status(201).json({ message: 'Lead created', lead: newLead });
});

// ✅ UPDATE Lead (Reps only, own leads)
router.put('/:id', auth(['rep']), (req, res) => {
  const leads = readLeads();
  const { id } = req.params;
  const userId = req.user.userId;

  const index = leads.findIndex(l => l.id === id && l.ownerId === userId);
  if (index === -1) return res.status(404).json({ message: 'Lead not found or unauthorized' });

  leads[index] = { ...leads[index], ...req.body };
  writeLeads(leads);

  res.json({ message: 'Lead updated', lead: leads[index] });
});

// ✅ DELETE Lead (Reps only, own leads)
router.delete('/:id', auth(['rep']), (req, res) => {
  let leads = readLeads();
  const { id } = req.params;
  const userId = req.user.userId;

  const exists = leads.find(l => l.id === id && l.ownerId === userId);
  if (!exists) return res.status(404).json({ message: 'Lead not found or unauthorized' });

  leads = leads.filter(l => !(l.id === id && l.ownerId === userId));
  writeLeads(leads);

  res.json({ message: 'Lead deleted' });
});

// ✅ CONVERT Lead → Opportunity
router.post('/:id/convert', auth(['rep']), (req, res) => {
  const leads = readLeads();
  const opps = readOpportunities();
  const { id } = req.params;
  const userId = req.user.userId;

  const leadIndex = leads.findIndex(l => l.id === id && l.ownerId === userId);
  if (leadIndex === -1) return res.status(404).json({ message: 'Lead not found or unauthorized' });

  const lead = leads[leadIndex];

  // Update Lead status
  leads[leadIndex].status = 'Qualified';
  writeLeads(leads);

  // Create Opportunity
  const newOpportunity = {
    id: 'o' + Date.now(),
    title: `${lead.name} – First Deal`,
    value: req.body.value || 0,
    stage: 'Discovery',
    ownerId: userId,
    leadId: lead.id
  };

  opps.push(newOpportunity);
  writeOpportunities(opps);

  res.status(201).json({
    message: 'Lead converted to opportunity',
    opportunity: newOpportunity
  });
});

module.exports = router;
