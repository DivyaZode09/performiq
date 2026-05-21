const mongoose = require('mongoose');
const User = require('./models/User.model');
const Cycle = require('./models/Cycle.model');
const CompetencyFramework = require('./models/Competency.model');
const Goal = require('./models/Goal.model');
const Review = require('./models/Review.model');
const Notification = require('./models/Notification.model');

const seed = async () => {
  
  // Clear all collections
  await Promise.all([
    User.deleteMany({}), Cycle.deleteMany({}), CompetencyFramework.deleteMany({}),
    Goal.deleteMany({}), Review.deleteMany({}), Notification.deleteMany({}),
  ]);
  console.log('🗑️  Cleared database');

  // Create users
  const hr = await User.create({ name: 'Sunita Sharma', email: 'hr@performiq.com', password: 'password123', role: 'hr', department: 'Human Resources', jobLevel: 'VP' });
  const mgr = await User.create({ name: 'Aarav Patel', email: 'manager@performiq.com', password: 'password123', role: 'manager', department: 'Engineering', jobLevel: 'Lead' });
  const emp1 = await User.create({ name: 'Priya Verma', email: 'priya@performiq.com', password: 'password123', role: 'employee', department: 'Engineering', jobLevel: 'Senior', managerId: mgr._id });
  const emp2 = await User.create({ name: 'Rahul Singh', email: 'rahul@performiq.com', password: 'password123', role: 'employee', department: 'Engineering', jobLevel: 'Mid', managerId: mgr._id });
  const emp3 = await User.create({ name: 'Ananya Gupta', email: 'ananya@performiq.com', password: 'password123', role: 'employee', department: 'Engineering', jobLevel: 'Junior', managerId: mgr._id });
  const emp4 = await User.create({ name: 'Vikram Reddy', email: 'vikram@performiq.com', password: 'password123', role: 'employee', department: 'Design', jobLevel: 'Senior', managerId: mgr._id });
  console.log('👥 Created 6 users');

  // Create competency framework
  const framework = await CompetencyFramework.create({
    name: 'Engineering Competency Framework 2026',
    createdBy: hr._id,
    competencies: [
      { name: 'Technical Excellence', description: 'Code quality, architecture decisions', weight: 30, applicableRoles: ['employee', 'manager'] },
      { name: 'Communication', description: 'Written and verbal clarity', weight: 20, applicableRoles: ['employee', 'manager'] },
      { name: 'Leadership', description: 'Initiative and mentoring', weight: 20, applicableRoles: ['employee', 'manager'] },
      { name: 'Problem Solving', description: 'Analytical thinking', weight: 15, applicableRoles: ['employee', 'manager'] },
      { name: 'Teamwork', description: 'Collaboration and support', weight: 15, applicableRoles: ['employee', 'manager'] },
    ],
  });
  console.log('📋 Created competency framework');

  // Create cycles
  const now = new Date();
  const cycle1 = await Cycle.create({
    name: 'Q1 2026 Review', type: 'quarterly', scope: 'all',
    currentPhase: 'completed', createdBy: hr._id,
    competencyFrameworkId: framework._id,
    phases: {
      selfAssessment: { open: new Date(2026, 0, 1), close: new Date(2026, 0, 15) },
      peerReview: { open: new Date(2026, 0, 16), close: new Date(2026, 0, 31) },
      managerEval: { open: new Date(2026, 1, 1), close: new Date(2026, 1, 15) },
      calibration: { open: new Date(2026, 1, 16), close: new Date(2026, 1, 28) },
      resultsPublished: { open: new Date(2026, 2, 1) },
    },
  });
  const cycle2 = await Cycle.create({
    name: 'Q2 2026 Review', type: 'quarterly', scope: 'all',
    currentPhase: 'self_assessment', createdBy: hr._id,
    competencyFrameworkId: framework._id,
    phases: {
      selfAssessment: { open: new Date(2026, 3, 1), close: new Date(2026, 3, 15) },
      peerReview: { open: new Date(2026, 3, 16), close: new Date(2026, 3, 30) },
      managerEval: { open: new Date(2026, 4, 1), close: new Date(2026, 4, 15) },
      calibration: { open: new Date(2026, 4, 16), close: new Date(2026, 4, 31) },
      resultsPublished: { open: new Date(2026, 5, 1) },
    },
  });
  console.log('🔄 Created 2 cycles');

  // Create reviews for Q1
  const compIds = framework.competencies.map(c => c._id);
  const employees = [emp1, emp2, emp3, emp4];
  for (const emp of employees) {
    await Review.create({
      cycleId: cycle1._id, revieweeId: emp._id, reviewerId: emp._id, type: 'self', status: 'submitted',
      competencyRatings: compIds.map((id, i) => ({ competencyId: id, rating: 3 + Math.round(Math.random() * 2), comment: 'Good progress' })),
      freeText: { accomplishments: 'Led key project', areasForGrowth: 'Public speaking', supportNeeded: 'Training budget' },
      overallScore: 3.5 + Math.random() * 1.5, submittedAt: new Date(2026, 0, 10),
    });
    await Review.create({
      cycleId: cycle1._id, revieweeId: emp._id, reviewerId: mgr._id, type: 'manager', status: 'submitted',
      competencyRatings: compIds.map((id) => ({ competencyId: id, rating: 3 + Math.round(Math.random() * 2), comment: 'Meets expectations' })),
      overallScore: 3.5 + Math.random() * 1.5, submittedAt: new Date(2026, 1, 10),
    });
  }
  console.log('📝 Created reviews for Q1');

  // Create goals
  const goalData = [
    { title: 'Complete React certification', ownerId: emp1._id, category: 'personal_dev', progress: 75, status: 'in_progress', dueDate: new Date(2026, 5, 30) },
    { title: 'Lead code review sessions', ownerId: emp1._id, category: 'team', progress: 50, status: 'in_progress', dueDate: new Date(2026, 5, 15) },
    { title: 'Improve API response times by 20%', ownerId: emp2._id, category: 'team', progress: 30, status: 'in_progress', dueDate: new Date(2026, 6, 31) },
    { title: 'Launch v2.0 platform', ownerId: hr._id, category: 'company_okr', progress: 40, status: 'in_progress', dueDate: new Date(2026, 8, 30) },
    { title: 'Achieve 95% test coverage', ownerId: emp3._id, category: 'personal_dev', progress: 60, status: 'in_progress', dueDate: new Date(2026, 5, 30) },
    { title: 'Redesign dashboard UI', ownerId: emp4._id, category: 'team', progress: 90, status: 'in_progress', dueDate: new Date(2026, 4, 30) },
  ];
  await Goal.insertMany(goalData);
  console.log('🎯 Created 6 goals');

  // Create notifications
  await Notification.insertMany([
    { userId: emp1._id, type: 'cycle_phase_open', title: 'Q2 Self-Assessment Open', body: 'Your self-assessment for Q2 2026 is now open.', link: '/self-assessment/' + cycle2._id },
    { userId: emp2._id, type: 'cycle_phase_open', title: 'Q2 Self-Assessment Open', body: 'Your self-assessment for Q2 2026 is now open.', link: '/self-assessment/' + cycle2._id },
    { userId: mgr._id, type: 'peer_review_request', title: 'Peer Review Request', body: 'You have been nominated to review a colleague.', link: '/peer-reviews' },
  ]);
  console.log('🔔 Created notifications');
  console.log('\n✅ Seed complete! Login credentials:');
  console.log('   HR: hr@performiq.com / password123');
  console.log('   Manager: manager@performiq.com / password123');
  console.log('   Employee: priya@performiq.com / password123');
};

module.exports = seed;
