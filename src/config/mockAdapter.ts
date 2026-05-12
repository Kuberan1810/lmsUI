import MockAdapter from 'axios-mock-adapter';
import api from './axios';

const mock = new MockAdapter(api, { delayResponse: 500 });

const courses = [
  { course_id: 1, course_name: 'Frontend Development' },
  { course_id: 2, course_name: 'Backend Development' }
];

const myCourses = [
  { id: 1, course_id: 'AM101', course_name: 'AI / ML Frontier Engineer', instructor: 'Naveenkumar S', duration_months: 6, total_lessons: 40, progress: 30, status: 'In progress', title: 'AI / ML Frontier Engineer' },
  // { id: 2, course_id: 'C102', course_name: 'React Mastery', instructor: 'Sarah Connor', duration_months: 3, total_lessons: 20, progress: 60, status: 'In progress', title: 'React Mastery' }
];

const batches = {
  course_id: 1,
  course_name: 'Frontend Development',
  batches: ['Batch A', 'Batch B']
};

const modules = [
  { module_id: 1, module_name: 'React Basics' },
  { module_id: 2, module_name: 'Advanced Hooks' }
];

const assignments = [
  {
    id: 1,
    course_id: 1,
    batch_name: 'Batch A',
    module_name: 'React Basics',
    title: 'Build a Todo App',
    description: 'Create a simple Todo App using React state.',
    objective: 'Understand useState',
    expected_outcome: 'A working Todo App',
    due_date: '2026-05-20',
    created_at: new Date().toISOString(),
    resources: []
  }
];

const studentDashboardAssignments = [
  {
    assignment_id: 1,
    course_code: 'FD101',
    course_name: 'Frontend Development',
    module_name: 'React Basics',
    title: 'Build a Todo App',
    due_date: '2026-05-20',
    due_time: '23:59:00',
    status: 'in_progress',
    submission_id: null,
    grade: null
  }
];

const testList = [
  {
    id: 1,
    title: 'React Quiz',
    module_name: 'React Basics',
    batch_name: 'Batch A',
    start_time: '2026-05-15T10:00:00Z',
    end_time: '2026-05-15T11:00:00Z',
    created_at: '2026-05-10T10:00:00Z'
  }
];

const submissionsList = {
  assignment_id: 1,
  title: 'Build a Todo App',
  batch_name: 'Batch A',
  total_enrolled: 20,
  total_submitted: 15,
  students: [
    {
      student_id: 'S001',
      student_name: 'John Doe',
      status: 'submitted',
      submitted_at: new Date().toISOString(),
      grade: 'A',
      submission_id: 101,
      submission_text: 'Here is my assignment.'
    }
  ]
};

const chatPosts = [
  {
    id: 1,
    course_id: 1,
    batch_name: 'Batch A',
    content: 'Welcome to the new batch! Please introduce yourselves below.',
    created_at: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    updated_at: new Date(Date.now() - 86400000).toISOString(),
    is_pinned: true,
    pinned_at: new Date().toISOString(),
    author: { id: 1, name: 'Instructor Bob', role: 'instructor' },
    is_instructor: true,
    like_count: 12,
    reply_count: 5,
    is_liked_by_me: true,
    is_bookmarked_by_me: false,
    replies: []
  },
  {
    id: 2,
    course_id: 1,
    batch_name: 'Batch A',
    content: 'Hi everyone! I am excited to start learning React. Does anyone have good resources for styling components?',
    created_at: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    updated_at: new Date(Date.now() - 3600000).toISOString(),
    is_pinned: false,
    pinned_at: null,
    author: { id: 3, name: 'Alice Smith', role: 'student' },
    is_instructor: false,
    like_count: 3,
    reply_count: 2,
    is_liked_by_me: false,
    is_bookmarked_by_me: false,
    replies: []
  },
  {
    id: 3,
    course_id: 1,
    batch_name: 'Batch A',
    content: 'I highly recommend using TailwindCSS! It saves so much time compared to writing custom CSS.',
    created_at: new Date(Date.now() - 1800000).toISOString(), // 30 minutes ago
    updated_at: new Date(Date.now() - 1800000).toISOString(),
    is_pinned: false,
    pinned_at: null,
    author: { id: 4, name: 'David Lee', role: 'student' },
    is_instructor: false,
    like_count: 5,
    reply_count: 0,
    is_liked_by_me: false,
    is_bookmarked_by_me: true,
    replies: []
  }
];

const qaPosts = [
  {
    id: 1,
    course_id: 1,
    batch_name: 'Batch-A',
    content: 'How do I implement TanStack Query hooks?',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    is_pinned: false,
    pinned_at: null,
    author: { id: 2, name: 'Student John', role: 'student' },
    is_instructor: false,
    like_count: 2,
    reply_count: 1,
    is_liked_by_me: false,
    is_bookmarked_by_me: false,
    visibility: 'public',
    replies: [
        { id: 101, post_id: 1, content: 'You can use useQuery directly.', created_at: new Date().toISOString(), updated_at: new Date().toISOString(), is_instructor: true, author: { id: 1, name: 'Naveenkumar S', role: 'instructor' } }
    ]
  }
];

const activeSession = {
  session_id: 999,
  join_url: 'https://meet.google.com/abc-defg-hij',
  course_name: 'AI / ML Frontier Engineer',
  instructor: 'Naveenkumar S',
  topic: 'Intro to GenAI',
  students_count: 15
};

// --- Auth ---
mock.onPost('/auth/login').reply((config) => {
  const email = config.params?.email || 'student@example.com';
  const isInstructor = email.includes('instructor');
  
  return [200, {
    access_token: 'header.eyJleHAiOjk5OTk5OTk5OTl9.signature',
    user: { 
      id: isInstructor ? 2 : 1, 
      name: isInstructor ? 'Dr. Sarah (Instructor)' : 'John Doe (Student)', 
      role: isInstructor ? 'instructor' : 'student', 
      email: email 
    }
  }];
});

// --- Courses (My Courses) ---
mock.onGet('/courses/my').reply(200, myCourses);

// --- Assignments ---
mock.onGet('/assignments/courses').reply(200, courses);
mock.onGet('/assignments/batches').reply(200, batches);
mock.onGet('/assignments/modules').reply(200, modules);
mock.onGet('/assignments/').reply(200, assignments);
mock.onGet('/assignments/my/list').reply(200, assignments);
mock.onGet('/assignments/dashboard').reply(200, studentDashboardAssignments);

// Match regex for assignments dynamic routes
mock.onGet(/\/assignments\/\d+\/submissions/).reply(200, submissionsList);
mock.onGet(/\/assignments\/\d+\/my-submission/).reply(200, null);
mock.onGet(/\/assignments\/\d+/).reply(200, assignments[0]);

mock.onPost('/assignments/').reply(200, assignments[0]);
mock.onPost(/\/assignments\/\d+\/resources/).reply(200, {});
mock.onPost(/\/assignments\/\d+\/submit/).reply(200, { id: 101, status: 'submitted' });
mock.onPut(/\/assignments\/\d+\/submissions\/\d+\/grade/).reply(200, {});
mock.onPut(/\/assignments\/\d+/).reply(200, assignments[0]);
mock.onDelete(/\/assignments\/\d+/).reply(200, {});

// --- Tests ---
mock.onGet('/tests/').reply(200, testList);
mock.onGet(/\/tests\/\d+\/details/).reply(200, {
  test_id: 1, title: 'React Quiz', module_name: 'React', date: '2026-05-15', duration_minutes: 60, total_enrolled: 20, total_submitted: 18, total_passed: 15, total_failed: 3, students: []
});
mock.onGet(/\/tests\/\d+\/submission\/\d+/).reply(200, {
  submission_id: 1, test_id: 1, student_id: 'S001', score: 90, is_passed: true, status: 'graded', answers: []
});
mock.onPost('/tests/').reply(200, testList[0]);
mock.onPut(/\/tests\/\d+/).reply(200, testList[0]);
mock.onPost(/\/tests\/\d+\/start/).reply(200, "Started");
mock.onPost(/\/tests\/\d+\/submit/).reply(200, "Submitted");

// --- Chat / QA Feed ---
mock.onGet(/\/chat\/\d+\/[^\/]+\/bookmarks\/my/).reply(200, []);
mock.onGet(/\/chat\/\d+\/[^\/]+\/\d+/).reply(200, chatPosts[0]);
mock.onGet(/\/chat\/\d+\/[^\/]+/).reply(200, chatPosts);
mock.onPost(/\/chat\/\d+\/[^\/]+\/\d+\/replies/).reply(200, { id: 2, content: 'Reply', author: { id: 2, name: 'Student', role: 'student' } });
mock.onPost(/\/chat\/\d+\/[^\/]+\/\d+\/(like|bookmark|pin)/).reply(200, "Success");
mock.onPost(/\/chat\/\d+\/[^\/]+/).reply(200, chatPosts[0]);
mock.onDelete(/\/chat\/\d+\/[^\/]+\/replies\/\d+/).reply(200, "Deleted");
mock.onDelete(/\/chat\/\d+\/[^\/]+\/\d+/).reply(200, "Deleted");

mock.onGet(/\/api\/courses\/\d+\/qa(\/|$)/).reply(200, qaPosts);
mock.onPost(/\/api\/courses\/\d+\/qa(\/|$)/).reply(200, qaPosts[0]);
mock.onPatch(/\/api\/courses\/\d+\/qa\/\d+\/(pin|bookmark|visibility)/).reply(200, { pinned: true, visibility: 'public' });
mock.onPost(/\/api\/courses\/\d+\/qa\/\d+\/like/).reply(200, "Success");
mock.onDelete(/\/api\/courses\/\d+\/qa\/\d+/).reply(200, "Deleted");

// --- Sessions ---
mock.onGet('/sessions/active').reply(200, activeSession);
mock.onGet('/sessions/live').reply(200, [activeSession]);
mock.onPost(/\/sessions\/(join|leave|start)/).reply(200, { success: true });

// --- Batches ---
mock.onGet(/\/batches\/\d+\/[^\/]+\/overview/).reply(200, {
  attendance_rate: 85, attendance_window_days: 7, total_classes: 20, classes_total: 20, classes_completed: 10, classes_completion_percent: 50, total_students: 25, average_score: 88, average_score_max: 100, course_title: 'Frontend Development', batch_name: 'Batch A'
});

// --- Notifications ---
mock.onGet('/notifications/').reply(200, [
  { id: 1, user_id: 1, title: 'Welcome', message: 'Welcome to LMS', is_read: false, type: 'system', created_at: new Date().toISOString(), reference_id: null, reference_type: null }
]);
mock.onPut(/\/notifications\/\d+\/read/).reply(200, {});
mock.onPut('/notifications/read-all').reply(200, {});

// --- Enroll ---
mock.onGet('/enroll/courses').reply(200, courses);
mock.onGet(/\/enroll\/batches/).reply(200, batches.batches);
mock.onGet('/enroll/generate-id').reply(200, { student_id: 'STU-9999' });
mock.onPost('/enroll/student').reply(200, { success: true });

// --- Chat DMs and Groups (Arrays) ---
mock.onGet(/\/api\/chats\/conversations(\/|$)/).reply(200, []);
mock.onGet(/\/api\/chats\/conversations\/\d+\/messages/).reply(200, []);
mock.onGet(/\/api\/chats\/groups\/by-batch/).reply(200, []);
mock.onGet(/\/api\/chats\/groups\/\d+\/messages/).reply(200, []);
mock.onGet(/\/api\/chats\/groups\/\d+\/members/).reply(200, []);
mock.onGet(/\/api\/courses\/\d+\/qa\/\d+\/replies/).reply(200, []);

// Any other request will just return a 200 OK with empty object
mock.onAny().reply(200, {});

export default mock;
