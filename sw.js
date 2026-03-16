const DUMMY_DATA = {
  '/api/activities': {
    success: true,
    count: 25,
    data: [
      { id: 'rec1', fields: { 'Activity Name': 'AI Ethics Research Paper', 'Activity Category (one word description)': 'Research', 'Associated Pod': 'Tech Pod', 'Deliverable': 'Publication (Article - Peer-reviewed)', 'Activity Start Date': '2025-01-15', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q1: March-May 2025' } },
      { id: 'rec2', fields: { 'Activity Name': 'Community Art Exhibition', 'Activity Category (one word description)': 'Art Exhibition', 'Associated Pod': 'Ka Hawai\'i Pae Aina Pod', 'Deliverable': 'Art Exhibition', 'Activity Start Date': '2025-02-01', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q1: March-May 2025' } },
      { id: 'rec3', fields: { 'Activity Name': 'Policy Brief on Climate', 'Activity Category (one word description)': 'Policy Publication', 'Associated Pod': 'Haudenosaunee Pod', 'Deliverable': 'Policy Brief', 'Activity Start Date': '2025-01-20', 'Reporting Type': 'CFP', 'Reporting Year & Quarter': 'Y3 Q1: March-May 2025' } },
      { id: 'rec4', fields: { 'Activity Name': 'Data Visualization Software', 'Activity Category (one word description)': 'Software Application', 'Associated Pod': 'Tech Pod', 'Deliverable': 'Software', 'Activity Start Date': '2025-01-10', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q1: March-May 2025' } },
      { id: 'rec5', fields: { 'Activity Name': 'Indigenous Music Festival', 'Activity Category (one word description)': 'Artistic Performance', 'Associated Pod': 'Niitsitapi Pod', 'Deliverable': 'Performance', 'Activity Start Date': '2025-02-15', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q2: June-Aug 2025' } },
      { id: 'rec6', fields: { 'Activity Name': 'Machine Learning Workshop', 'Activity Category (one word description)': 'Workshop', 'Associated Pod': 'Tech Pod', 'Deliverable': 'Workshop', 'Activity Start Date': '2025-01-25', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q1: March-May 2025' } },
      { id: 'rec7', fields: { 'Activity Name': 'Patent Application Filed', 'Activity Category (one word description)': 'Patents', 'Associated Pod': 'Abundant Intelligences - Program Management (Pod)', 'Deliverable': 'Patent', 'Activity Start Date': '2025-02-01', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q2: June-Aug 2025' } },
      { id: 'rec8', fields: { 'Activity Name': 'Youth Art Program', 'Activity Category (one word description)': 'Artwork', 'Associated Pod': 'T\'Karonto Pod', 'Deliverable': 'Art Program', 'Activity Start Date': '2025-01-05', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q1: March-May 2025' } },
      { id: 'rec9', fields: { 'Activity Name': 'Healthcare AI Platform', 'Activity Category (one word description)': 'Software Application', 'Associated Pod': 'Wíhaŋble S\'a Pod', 'Deliverable': 'Software', 'Activity Start Date': '2025-02-10', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q2: June-Aug 2025' } },
      { id: 'rec10', fields: { 'Activity Name': 'Research Symposium', 'Activity Category (one word description)': 'Conference', 'Associated Pod': 'Hiringa te Mahara (Pod)', 'Deliverable': 'Conference', 'Activity Start Date': '2025-01-30', 'Reporting Type': 'CFP', 'Reporting Year & Quarter': 'Y3 Q1: March-May 2025' } },
      { id: 'rec11', fields: { 'Activity Name': 'Digital Archive Project', 'Activity Category (one word description)': 'Research', 'Associated Pod': 'Ka Hawai\'i Pae Aina Pod', 'Deliverable': 'Research Report', 'Activity Start Date': '2025-02-05', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q2: June-Aug 2025' } },
      { id: 'rec12', fields: { 'Activity Name': 'Traditional Dance Performance', 'Activity Category (one word description)': 'Artistic Performance', 'Associated Pod': 'Haudenosaunee Pod', 'Deliverable': 'Performance', 'Activity Start Date': '2025-01-18', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q1: March-May 2025' } },
      { id: 'rec13', fields: { 'Activity Name': 'Environmental Policy Report', 'Activity Category (one word description)': 'Policy Publication', 'Associated Pod': 'Niitsitapi Pod', 'Deliverable': 'Policy Brief', 'Activity Start Date': '2025-02-12', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q2: June-Aug 2025' } },
      { id: 'rec14', fields: { 'Activity Name': 'Mobile App Development', 'Activity Category (one word description)': 'Software Application', 'Associated Pod': 'Tech Pod', 'Deliverable': 'Software', 'Activity Start Date': '2025-01-22', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q1: March-May 2025' } },
      { id: 'rec15', fields: { 'Activity Name': 'Book Publication', 'Activity Category (one word description)': 'Book', 'Associated Pod': 'T\'Karonto Pod', 'Deliverable': 'Book', 'Activity Start Date': '2025-02-08', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q2: June-Aug 2025' } },
      { id: 'rec16', fields: { 'Activity Name': 'Pod Meeting Q1', 'Activity Category (one word description)': 'Meeting', 'Associated Pod': 'Tech Pod', 'Deliverable': 'Pod Meeting (12 per year)', 'Activity Start Date': '2025-01-15', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q1: March-May 2025' } },
      { id: 'rec17', fields: { 'Activity Name': 'Pod Open House', 'Activity Category (one word description)': 'Event', 'Associated Pod': 'Ka Hawai\'i Pae Aina Pod', 'Deliverable': 'Pod Open House (2 per year)', 'Activity Start Date': '2025-02-20', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q2: June-Aug 2025' } },
      { id: 'rec18', fields: { 'Activity Name': 'Community Engagement Event', 'Activity Category (one word description)': 'Community Engagement', 'Associated Pod': 'Wíhaŋble S\'a Pod', 'Deliverable': 'Pod Community Engagement', 'Activity Start Date': '2025-01-28', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q1: March-May 2025' } },
      { id: 'rec19', fields: { 'Activity Name': 'Research Assistant Hired', 'Activity Category (one word description)': 'Hiring', 'Associated Pod': 'Abundant Intelligences - Program Management (Pod)', 'Deliverable': 'Personnel', 'Activity Start Date': '2025-02-03', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q2: June-Aug 2025' } },
      { id: 'rec20', fields: { 'Activity Name': 'Podcast Episode Released', 'Activity Category (one word description)': 'Publication Media and Information (Interview, newspaper, radio)', 'Associated Pod': 'Hiringa te Mahara (Pod)', 'Deliverable': 'Media', 'Activity Start Date': '2025-01-12', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q1: March-May 2025' } },
      { id: 'rec21', fields: { 'Activity Name': 'VR Experience', 'Activity Category (one word description)': 'Software Application', 'Associated Pod': 'Tech Pod', 'Deliverable': 'Software', 'Activity Start Date': '2025-02-14', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q2: June-Aug 2025' } },
      { id: 'rec22', fields: { 'Activity Name': 'Sculpture Exhibition', 'Activity Category (one word description)': 'Art Exhibition', 'Associated Pod': 'Niitsitapi Pod', 'Deliverable': 'Exhibition', 'Activity Start Date': '2025-01-08', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q1: March-May 2025' } },
      { id: 'rec23', fields: { 'Activity Name': 'Grant Proposal Submitted', 'Activity Category (one word description)': 'Grant', 'Associated Pod': 'Haudenosaunee Pod', 'Deliverable': 'Grant', 'Activity Start Date': '2025-02-06', 'Reporting Type': 'CFP', 'Reporting Year & Quarter': 'Y3 Q2: June-Aug 2025' } },
      { id: 'rec24', fields: { 'Activity Name': 'Chapter in Academic Book', 'Activity Category (one word description)': 'Book Chapter', 'Associated Pod': 'T\'Karonto Pod', 'Deliverable': 'Book Chapter', 'Activity Start Date': '2025-01-17', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q1: March-May 2025' } },
      { id: 'rec25', fields: { 'Activity Name': 'Online Course Launched', 'Activity Category (one word description)': 'Education', 'Associated Pod': 'Ka Hawai\'i Pae Aina Pod', 'Deliverable': 'Course', 'Activity Start Date': '2025-02-18', 'Reporting Type': 'POD', 'Reporting Year & Quarter': 'Y3 Q2: June-Aug 2025' } }
    ]
  },

  '/api/stats/summary': {
    success: true,
    data: {
      totalActivities: 25,
      categoryCounts: {
        'Research': 2,
        'Art Exhibition': 2,
        'Policy Publication': 2,
        'Software Application': 4,
        'Artistic Performance': 2,
        'Workshop': 1,
        'Patents': 1,
        'Artwork': 1,
        'Conference': 1,
        'Meeting': 1,
        'Event': 1,
        'Community Engagement': 1,
        'Hiring': 1,
        'Publication Media and Information (Interview, newspaper, radio)': 1,
        'Grant': 1,
        'Book Chapter': 1,
        'Education': 1
      },
      podCounts: {
        'Tech Pod': 5,
        'Ka Hawai\'i Pae Aina Pod': 3,
        'Haudenosaunee Pod': 3,
        'Niitsitapi Pod': 3,
        'Abundant Intelligences - Program Management (Pod)': 2,
        'Wíhaŋble S\'a Pod': 2,
        'T\'Karonto Pod': 3,
        'Hiringa te Mahara (Pod)': 2
      },
      deliverableCounts: {
        'Publication (Article - Peer-reviewed)': 1,
        'Art Exhibition': 1,
        'Policy Brief': 2,
        'Software': 4,
        'Performance': 2,
        'Workshop': 1,
        'Patent': 1,
        'Art Program': 1,
        'Conference': 1,
        'Research Report': 1,
        'Book': 1,
        'Pod Meeting (12 per year)': 1,
        'Pod Open House (2 per year)': 1,
        'Pod Community Engagement': 1,
        'Personnel': 1,
        'Media': 1,
        'Grant': 1,
        'Book Chapter': 1,
        'Course': 1
      }
    }
  },

  '/api/stats/hires': {
    undergraduate: 12,
    masters: 8,
    doctoral: 6,
    postdoc: 3,
    total: 29
  },

  '/api/stats/deliverables': {
    byPod: {
      'Tech Pod': { openHouse: 1, meeting: 3, communityEngagement: 2, total: 6 },
      'Ka Hawai\'i Pae Aina Pod': { openHouse: 1, meeting: 2, communityEngagement: 1, total: 4 },
      'Haudenosaunee Pod': { openHouse: 0, meeting: 2, communityEngagement: 1, total: 3 },
      'Niitsitapi Pod': { openHouse: 0, meeting: 1, communityEngagement: 1, total: 2 },
      'Wíhaŋble S\'a Pod': { openHouse: 0, meeting: 1, communityEngagement: 1, total: 2 },
      'T\'Karonto Pod': { openHouse: 0, meeting: 1, communityEngagement: 0, total: 1 },
      'Hiringa te Mahara (Pod)': { openHouse: 0, meeting: 1, communityEngagement: 0, total: 1 },
      'Abundant Intelligences - Program Management (Pod)': { openHouse: 0, meeting: 1, communityEngagement: 0, total: 1 }
    },
    byType: { openHouse: 2, meeting: 12, communityEngagement: 6 },
    total: 20
  },

  '/api/stats/publications': {
    artistic: {
      byPod: {
        'Ka Hawai\'i Pae Aina Pod': { exhibitionsPerformances: 1, newArtworks: 0, total: 1 },
        'Niitsitapi Pod': { exhibitionsPerformances: 1, newArtworks: 1, total: 2 },
        'Haudenosaunee Pod': { exhibitionsPerformances: 1, newArtworks: 0, total: 1 },
        'T\'Karonto Pod': { exhibitionsPerformances: 0, newArtworks: 1, total: 1 }
      },
      byType: { exhibitionsPerformances: 3, newArtworks: 2 },
      total: 5
    },
    policy: {
      byPod: {
        'Haudenosaunee Pod': { policyPublications: 1, total: 1 },
        'Niitsitapi Pod': { policyPublications: 1, total: 1 }
      },
      byType: { policyPublications: 2 },
      total: 2
    },
    written: {
      byPod: {
        'T\'Karonto Pod': { bookPublications: 1, bookChapters: 1, peerReviewed: 0, mediaPopular: 0, total: 2 },
        'Tech Pod': { bookPublications: 0, bookChapters: 0, peerReviewed: 1, mediaPopular: 0, total: 1 },
        'Hiringa te Mahara (Pod)': { bookPublications: 0, bookChapters: 0, peerReviewed: 0, mediaPopular: 1, total: 1 }
      },
      byType: { bookPublications: 1, bookChapters: 1, peerReviewed: 1, mediaPopular: 1 },
      total: 4
    },
    byReportingType: {
      POD: { bookChapters: 1, bookPublications: 1, exhibitionsPerformances: 3, newArtworks: 2, peerReviewed: 1, policyPublications: 2, mediaPopular: 1 },
      CFP: { bookChapters: 0, bookPublications: 0, exhibitionsPerformances: 0, newArtworks: 0, peerReviewed: 0, policyPublications: 0, mediaPopular: 0 }
    },
    reportingTypeValues: { 'POD': 11, 'CFP': 0 },
    total: 11
  },

  '/api/stats/technologies': {
    byType: { patents: 2, softwareApplications: 5 },
    byPod: {
      'Tech Pod': { patents: 1, softwareApplications: 3, total: 4 },
      'Abundant Intelligences - Program Management (Pod)': { patents: 1, softwareApplications: 0, total: 1 },
      'Wíhaŋble S\'a Pod': { patents: 0, softwareApplications: 1, total: 1 },
      'Ka Hawai\'i Pae Aina Pod': { patents: 0, softwareApplications: 1, total: 1 }
    },
    total: 7
  },

  '/api/stats/technologies/by-country': {
    US: { patents: 2, softwareApplications: 4, total: 6 },
    Canada: { patents: 0, softwareApplications: 0, total: 0 },
    NZ: { patents: 0, softwareApplications: 1, total: 1 }
  },

  '/api/stats/publications/by-country': {
    US: { artistic: 2, policy: 0, written: 1 },
    Canada: { artistic: 3, policy: 2, written: 1 },
    NZ: { artistic: 0, policy: 0, written: 2 }
  },

  '/api/stats/activities/by-quarter': {
    'Y1': { 'Q1': 45, 'Q2': 52, 'Q3': 38, 'Q4': 61 },
    'Y2': { 'Q1': 55, 'Q2': 48, 'Q3': 62, 'Q4': 58 },
    'Y3': { 'Q1': 25, 'Q2': 0, 'Q3': 0, 'Q4': 0 }
  },

  '/api/stats/technologies/by-quarter': {
    'Y1': { 'Q1': { patents: 0, softwareApplications: 1 }, 'Q2': { patents: 1, softwareApplications: 0 }, 'Q3': { patents: 0, softwareApplications: 1 }, 'Q4': { patents: 0, softwareApplications: 0 } },
    'Y2': { 'Q1': { patents: 0, softwareApplications: 1 }, 'Q2': { patents: 1, softwareApplications: 0 }, 'Q3': { patents: 0, softwareApplications: 1 }, 'Q4': { patents: 0, softwareApplications: 1 } },
    'Y3': { 'Q1': { patents: 1, softwareApplications: 2 }, 'Q2': { patents: 0, softwareApplications: 0 }, 'Q3': { patents: 0, softwareApplications: 0 }, 'Q4': { patents: 0, softwareApplications: 0 } }
  },

  '/api/stats/people': {
    churnRate: 8.5,
    churnLastYear: 12.3,
    churnDelta: -3.8,
    churnImproved: true,
    growth: 15,
    growthLastYear: 12,
    growthPct: 25.0,
    currentYear: 'Y3',
    lastYear: 'Y2'
  },

  '/api/stats/funding-agency-categories': {
    'NSF': 3,
    'NIH': 2,
    'DOE': 1,
    'Private Foundation': 2,
    'State Grant': 1
  },

  '/api/events': {
    success: true,
    count: 8,
    data: [
      { id: 'evt1', fields: { 'Event Name': 'Q1 All-Hands Meeting', 'Event Date': '2025-03-15', 'Event Type': 'Meeting' } },
      { id: 'evt2', fields: { 'Event Name': 'Tech Showcase', 'Event Date': '2025-04-10', 'Event Type': 'Showcase' } },
      { id: 'evt3', fields: { 'Event Name': 'Community Open House', 'Event Date': '2025-05-20', 'Event Type': 'Event' } },
      { id: 'evt4', fields: { 'Event Name': 'Research Symposium', 'Event Date': '2025-06-15', 'Event Type': 'Conference' } },
      { id: 'evt5', fields: { 'Event Name': 'Art Exhibition Opening', 'Event Date': '2025-07-01', 'Event Type': 'Exhibition' } },
      { id: 'evt6', fields: { 'Event Name': 'Policy Workshop', 'Event Date': '2025-08-12', 'Event Type': 'Workshop' } },
      { id: 'evt7', fields: { 'Event Name': 'Annual Review', 'Event Date': '2025-09-30', 'Event Type': 'Meeting' } },
      { id: 'evt8', fields: { 'Event Name': 'Holiday Celebration', 'Event Date': '2025-12-15', 'Event Type': 'Event' } }
    ]
  },

  '/api/fields/Associated Pod/unique': {
    success: true,
    field: 'Associated Pod',
    count: 8,
    values: [
      'Tech Pod',
      'Ka Hawai\'i Pae Aina Pod',
      'Haudenosaunee Pod',
      'Niitsitapi Pod',
      'Wíhaŋble S\'a Pod',
      'T\'Karonto Pod',
      'Hiringa te Mahara (Pod)',
      'Abundant Intelligences - Program Management (Pod)'
    ]
  },

  '/api/fields/Deliverable/unique': {
    success: true,
    field: 'Deliverable',
    count: 19,
    values: [
      'Publication (Article - Peer-reviewed)',
      'Art Exhibition',
      'Policy Brief',
      'Software',
      'Performance',
      'Workshop',
      'Patent',
      'Art Program',
      'Conference',
      'Research Report',
      'Book',
      'Pod Meeting (12 per year)',
      'Pod Open House (2 per year)',
      'Pod Community Engagement',
      'Personnel',
      'Media',
      'Grant',
      'Book Chapter',
      'Course'
    ]
  },

  '/api/activities/category/Research': {
    success: true,
    category: 'Research',
    count: 2,
    data: [
      { id: 'rec1', fields: { 'Activity Name': 'AI Ethics Research Paper', 'Activity Category (one word description)': 'Research', 'Associated Pod': 'Tech Pod', 'Deliverable': 'Publication (Article - Peer-reviewed)', 'Activity Start Date': '2025-01-15' } },
      { id: 'rec11', fields: { 'Activity Name': 'Digital Archive Project', 'Activity Category (one word description)': 'Research', 'Associated Pod': 'Ka Hawai\'i Pae Aina Pod', 'Deliverable': 'Research Report', 'Activity Start Date': '2025-02-05' } }
    ]
  },

  '/api/activities/pod/Tech Pod': {
    success: true,
    pod: 'Tech Pod',
    count: 5,
    data: [
      { id: 'rec1', fields: { 'Activity Name': 'AI Ethics Research Paper', 'Activity Category (one word description)': 'Research', 'Associated Pod': 'Tech Pod', 'Deliverable': 'Publication (Article - Peer-reviewed)', 'Activity Start Date': '2025-01-15' } },
      { id: 'rec4', fields: { 'Activity Name': 'Data Visualization Software', 'Activity Category (one word description)': 'Software Application', 'Associated Pod': 'Tech Pod', 'Deliverable': 'Software', 'Activity Start Date': '2025-01-10' } }
    ]
  }
};

const CACHE_NAME = 'dashboard-dummy-v1';
const API_CACHE = 'dashboard-api-cache-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && cacheName !== API_CACHE) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(handleApiRequest(event.request));
  } else if (url.pathname === '/health') {
    event.respondWith(
      new Response(JSON.stringify({ status: 'OK', timestamp: new Date().toISOString(), environment: 'dummy' }), {
        headers: { 'Content-Type': 'application/json' }
      })
    );
  }
});

async function handleApiRequest(request) {
  const url = new URL(request.url);
  const path = url.pathname;
  
  let dummyData = null;
  
  for (const [apiPath, data] of Object.entries(DUMMY_DATA)) {
    if (path === apiPath || path.startsWith(apiPath + '/')) {
      dummyData = data;
      break;
    }
  }
  
  if (!dummyData) {
    const categoryMatch = path.match(/\/api\/activities\/category\/(.+)/);
    if (categoryMatch) {
      dummyData = DUMMY_DATA['/api/activities/category/Research'];
    }
    
    const podMatch = path.match(/\/api\/activities\/pod\/(.+)/);
    if (podMatch) {
      dummyData = DUMMY_DATA['/api/activities/pod/Tech Pod'];
    }
  }
  
  if (dummyData) {
    return new Response(JSON.stringify(dummyData), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
  
  return new Response(JSON.stringify({ success: false, error: 'Endpoint not found in dummy data' }), {
    status: 404,
    headers: { 'Content-Type': 'application/json' }
  });
}
