// PerformIQ AI Assistant — Rule-based intelligent HR assistant
// No external API key required

const knowledgeBase = {
  selfAssessment: {
    keywords: ['self-assessment', 'self assessment', 'self review', 'evaluate myself', 'write about myself', 'self evaluation'],
    responses: [
      {
        title: '📝 Writing a Great Self-Assessment',
        content: `Here are my top tips for writing an impactful self-assessment:\n\n**1. Use the STAR Method**\nFor each accomplishment, describe the Situation, Task, Action, and Result.\n\n**2. Be Specific with Numbers**\nInstead of "I improved performance," write "I reduced API response time by 35%, from 800ms to 520ms."\n\n**3. Acknowledge Growth Areas**\nBeing honest about areas for improvement shows self-awareness. Frame them as opportunities: "I'm developing my public speaking skills by presenting at team meetings."\n\n**4. Align with Company Goals**\nConnect your achievements to team/company OKRs to show strategic impact.\n\n**5. Document Throughout the Quarter**\nKeep a running log of wins, feedback received, and challenges overcome.`
      }
    ]
  },
  peerReview: {
    keywords: ['peer review', 'peer feedback', 'review colleague', 'feedback for teammate', 'peer assessment', 'give feedback'],
    responses: [
      {
        title: '🤝 Giving Effective Peer Feedback',
        content: `Writing peer reviews that actually help people grow:\n\n**1. Be Specific, Not Vague**\n❌ "They're a great teammate"\n✅ "During the Q1 sprint, they proactively helped debug the payment module, saving us 2 days."\n\n**2. Use the SBI Framework**\n• **Situation**: When/where did you observe the behavior?\n• **Behavior**: What exactly did they do?\n• **Impact**: How did it affect the team/project?\n\n**3. Balance Strengths & Growth Areas**\nAim for a 3:1 ratio — three strengths for every growth suggestion.\n\n**4. Focus on Behaviors, Not Personality**\n❌ "They're disorganized"\n✅ "Meeting deadlines for documentation has been a challenge this quarter"\n\n**5. Be Constructive**\nSuggest specific actions they can take to improve.`
      }
    ]
  },
  goalSetting: {
    keywords: ['goal', 'okr', 'objective', 'key result', 'set goals', 'smart goal', 'target', 'kpi'],
    responses: [
      {
        title: '🎯 Setting Powerful Goals & OKRs',
        content: `Create goals that drive real results:\n\n**SMART Goals Framework**\n• **S**pecific: Clearly define what you want to achieve\n• **M**easurable: Include numbers or clear criteria\n• **A**chievable: Challenging but realistic\n• **R**elevant: Aligned with team/company objectives\n• **T**ime-bound: Set a clear deadline\n\n**OKR Best Practices**\n• Set 3-5 objectives per quarter\n• Each objective should have 2-4 key results\n• Aim for 70% completion (stretch goals)\n• Review weekly, not just at quarter-end\n\n**Example OKR:**\n🎯 Objective: Improve platform reliability\n📊 KR1: Reduce P1 incidents from 5/month to 1/month\n📊 KR2: Achieve 99.9% uptime (up from 99.5%)\n📊 KR3: Implement automated alerting for all critical services`
      }
    ]
  },
  managerEval: {
    keywords: ['manager evaluation', 'evaluate team', 'review team member', 'performance review', 'rating', 'calibration', 'evaluate employee'],
    responses: [
      {
        title: '👔 Manager Evaluation Best Practices',
        content: `Write evaluations that are fair, actionable, and motivating:\n\n**1. Prepare Thoroughly**\n• Review their self-assessment and peer feedback first\n• Check goal progress and project contributions\n• Note specific examples from the quarter\n\n**2. Rating Calibration**\n• 5 — Exceptional: Consistently exceeds all expectations\n• 4 — Exceeds: Often goes above and beyond\n• 3 — Meets: Solid, reliable performance\n• 2 — Developing: Some gaps to address\n• 1 — Below: Significant improvement needed\n\n**3. Avoid Common Biases**\n• **Recency bias**: Don't over-weight recent events\n• **Halo effect**: One great trait doesn't mean all are great\n• **Central tendency**: Don't default everyone to "Meets"\n\n**4. Create Action Plans**\nFor each growth area, provide:\n• Specific behavior to change\n• Resources or support available\n• Timeline for improvement\n• How you'll measure progress`
      }
    ]
  },
  improvementPlan: {
    keywords: ['improvement plan', 'pip', 'performance improvement', 'struggling', 'underperforming', 'help improve'],
    responses: [
      {
        title: '📈 Creating an Improvement Plan',
        content: `Build improvement plans that actually lead to growth:\n\n**Structure:**\n1. **Current State**: Clearly describe the performance gap\n2. **Expected State**: Define what "good" looks like with specifics\n3. **Action Items**: List 3-5 concrete steps with deadlines\n4. **Support Provided**: Training, mentoring, reduced workload\n5. **Check-in Schedule**: Weekly 1:1s to track progress\n6. **Timeline**: Usually 30-60-90 days\n\n**Tips for Managers:**\n• Frame it as a growth opportunity, not punishment\n• Be specific about what needs to change\n• Provide resources and remove blockers\n• Celebrate small wins along the way\n• Document everything for fairness`
      }
    ]
  },
  competency: {
    keywords: ['competency', 'skill', 'framework', 'technical', 'leadership', 'communication'],
    responses: [
      {
        title: '🧩 Understanding Competency Frameworks',
        content: `Competency frameworks help ensure fair, consistent evaluations:\n\n**Common Competencies:**\n• **Technical Excellence**: Code quality, system design, problem-solving\n• **Communication**: Clarity in writing, presentations, cross-team collaboration\n• **Leadership**: Initiative, mentoring, decision-making\n• **Teamwork**: Collaboration, conflict resolution, knowledge sharing\n• **Innovation**: Creative solutions, process improvement, learning agility\n\n**Rating Guide:**\n⭐ 1 — Needs significant development\n⭐⭐ 2 — Developing, shows potential\n⭐⭐⭐ 3 — Meets expectations consistently\n⭐⭐⭐⭐ 4 — Exceeds expectations\n⭐⭐⭐⭐⭐ 5 — Exceptional, role model\n\n**Tip:** Rate each competency independently based on observed behaviors, not overall impression.`
      }
    ]
  },
  general: {
    keywords: ['hello', 'hi', 'hey', 'help', 'what can you do', 'how to use', 'guide'],
    responses: [
      {
        title: '👋 Welcome to PerformIQ Assistant!',
        content: `I'm your AI-powered HR assistant. I can help you with:\n\n🔹 **Self-Assessments** — Tips for writing impactful self-reviews\n🔹 **Peer Reviews** — How to give constructive feedback\n🔹 **Goal Setting** — Creating SMART goals and OKRs\n🔹 **Manager Evaluations** — Best practices for fair reviews\n🔹 **Improvement Plans** — Structuring growth plans\n🔹 **Competency Frameworks** — Understanding rating criteria\n\nJust type your question or choose a topic above! For example:\n• "How do I write a good self-assessment?"\n• "Tips for setting OKRs"\n• "How to give peer feedback"`
      }
    ]
  }
};

function findBestResponse(message) {
  const lowerMessage = message.toLowerCase().trim();

  // Check each category
  let bestMatch = null;
  let bestScore = 0;

  for (const [category, data] of Object.entries(knowledgeBase)) {
    for (const keyword of data.keywords) {
      if (lowerMessage.includes(keyword)) {
        const score = keyword.length; // Longer matches are more specific
        if (score > bestScore) {
          bestScore = score;
          bestMatch = category;
        }
      }
    }
  }

  if (bestMatch) {
    const responses = knowledgeBase[bestMatch].responses;
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Fallback: general help
  return knowledgeBase.general.responses[0];
}

exports.chat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ success: false, message: 'Message is required.' });
    }

    const response = findBestResponse(message);

    // Simulate slight delay for natural feel
    await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));

    res.json({
      success: true,
      data: {
        reply: response.content,
        title: response.title,
        timestamp: new Date(),
      },
    });
  } catch (error) {
    console.error('AI chat error:', error);
    res.status(500).json({ success: false, message: 'AI assistant error.' });
  }
};

exports.getSuggestions = async (req, res) => {
  res.json({
    success: true,
    data: {
      suggestions: [
        { label: '📝 Self-Assessment Tips', prompt: 'How do I write a good self-assessment?' },
        { label: '🤝 Peer Feedback Guide', prompt: 'Tips for giving peer feedback' },
        { label: '🎯 Setting OKRs', prompt: 'How to set effective OKRs and goals?' },
        { label: '👔 Manager Review Tips', prompt: 'Best practices for manager evaluations' },
        { label: '📈 Improvement Plans', prompt: 'How to create an improvement plan?' },
        { label: '🧩 Competency Guide', prompt: 'Explain the competency framework' },
      ],
    },
  });
};
