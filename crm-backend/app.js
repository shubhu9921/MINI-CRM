const leadRoutes = require('./routes/leads');
app.use('/api/leads', leadRoutes);

const oppRoutes = require('./routes/opportunities');
app.use('/api/opportunities', oppRoutes);
