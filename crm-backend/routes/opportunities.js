const express = require('express');
const fs = require('fs');
const path = require('path');
const auth = require('../middleware/auth');
const router = express.Router();

const OPPS_FILE = path.join(__dirname, '../data/opportunities.json');

// Helpers
function readOpportunities() {
  const data = fs.readFileSync(OPPS_FILE, 'utf-8');
  return JSON.parse(data);
}

function writeOpportunities(opps) {
  fs.writeFileSync(OPPS_FILE, JSON.stringify(opps, null, 2));
}

// ✅ GET Opportunities
router.get('/', auth(['rep', 'manager']), (req, res) => {
  const opportunities = readOpportunities();
  const role = req.user.role;
  const userId = req.user.userId;

  const visibleOpps = role === 'manager'
    ? opportunities
    : opportunities.filter(o => o.ownerId === userId);

  res.json(visibleOpps);
});

// ✅ UPDATE Opportunity stage/value
router.put('/:id', auth(['rep', 'manager']), (req, res) => {
  const opportunities = readOpportunities();
  const { id } = req.params;
  const userId = req.user.userId;
  const role = req.user.role;

  const index = opportunities.findIndex(o => o.id === id);
  if (index === -1) return res.status(404).json({ message: 'Opportunity not found' });

  const opp = opportunities[index];

  // Only managers or owner reps can update
  if (role === 'rep' && opp.ownerId !== userId) {
    return res.status(403).json({ message: 'Unauthorized to update this opportunity' });
  }

  const updated = {
    ...opp,
    ...req.body // expected: value, stage
  };

  opportunities[index] = updated;
  writeOpportunities(opportunities);

  res.json({ message: 'Opportunity updated', opportunity: updated });
});

module.exports = router;
