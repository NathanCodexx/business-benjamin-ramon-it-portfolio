/**
 * Site Configuration — Benjamin Ramon
 * Update these values to connect your live scheduling tool.
 */
const SiteConfig = {
  consultant: {
    name: 'Benjamin Ramon',
    email: 'benjamin.ramon@email.com',
    timezone: 'GMT',
    availability: 'Mon – Fri, 9:00 AM – 6:00 PM (GMT)'
  },

  scheduling: {
    /**
     * Supported providers: 'calendly'
     * Set your Calendly scheduling link below, for example:
     * 'https://calendly.com/your-username/consultation'
     *
     * Create a free account at https://calendly.com
     * → Create an event type (e.g. 30-min consultation)
     * → Copy the event link and paste it here
     */
    provider: 'calendly',
    calendlyUrl: '',

    /** Minimum height of the embedded scheduler (pixels) */
    widgetHeight: 700
  },

  meetingTypes: [
    {
      id: 'online-training',
      title: 'Online Training',
      description: 'Discuss courses, workshops, or corporate training programs.',
      duration: '45 min',
      icon: 'bi-mortarboard-fill',
      emailSubject: 'Meeting Request — Online Training'
    },
    {
      id: 'ai-consultation',
      title: 'AI Consultation',
      description: 'Book a session for AI strategy, tools, and implementation planning.',
      duration: '30 min',
      icon: 'bi-robot',
      emailSubject: 'Meeting Request — AI Consultation'
    },
    {
      id: 'general',
      title: 'General Consultation',
      description: 'IT consulting, project planning, or any other inquiry.',
      duration: '30 min',
      icon: 'bi-calendar-check-fill',
      emailSubject: 'Meeting Request — General Consultation'
    }
  ]
};
