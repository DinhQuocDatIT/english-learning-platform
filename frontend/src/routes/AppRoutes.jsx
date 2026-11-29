import { Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "../layouts/LandingPage/LandingPage";
import Login from "../pages/auth/Login/Login";
import Register from "../pages/auth/Register/Register";
import MainLayout from "../layouts/MainLayout/MainLayout";
import Profile from "../pages/student/Profile/Profile";
import PrivateRoute from "./PrivateRoute";
import RoleRoute from "./RoleRoute";
import { ROLES } from "../constants/roles";
import AuthStorage from "../services/AuthStorage";
import PublicRoute from "./PublicRoute";
import AdminProfile from "../pages/admin/AdminProfile/AdminProfile";
import TeacherProfile from "../pages/teacher/TeacherProfile/TeacherProfile";
import VocabularyManagement from "../pages/vocabulary/VocabularyManagement/VocabularyManagement";
import DictionaryDetail from "../pages/vocabulary/DictionaryDetail/DictionaryDetail";
import TeacherManagement from "../pages/admin/TeacherManagement/TeacherManagement";
import CreateTeacher from "../pages/admin/CreateTeacher/CreateTeacher";
import TeacherDetail from "../pages/admin/TeacherDetail/TeacherDetail";
import StudentManagement from "../pages/shared/student/StudentManagement/StudentManagement";
import CreateStudent from "../pages/shared/student/CreateStudent/CreateStudent";
import StudentDetail from "../pages/shared/student/StudentDetail/StudentDetail";
import MyVocabulary from "../pages/student/MyVocabulary/MyVocabulary";
import CreateStudySession from "../pages/student/CreateStudySession/CreateStudySession";
import StudyFlashcard from "../pages/student/StudyFlashcard/StudyFlashcard";
import MembershipPackageManage from "../pages/admin/membershipPackage/MembershipPackageManage/MembershipPackageManage";
import MembershipPackageAdd from "../pages/admin/membershipPackage/MembershipPackageAdd/MembershipPackageAdd";
import MembershipPackageDetail from "../pages/admin/membershipPackage/MembershipPackageDetail/MembershipPackageDetail";
import MembershipPackageEdit from "../pages/admin/membershipPackage/MembershipPackageEdit/MembershipPackageEdit";
import StudentMembership from "../pages/student/Membership/StudentMembership";
import LevelManage from "../pages/admin/Level/LevelManage/LevelManage";
import DashBoard from "../pages/admin/DashBoard/DashBoard";

import CreateTopic from "../pages/admin/Topic/CreateTopic/CreateTopic";
import EditTopic from "../pages/admin/Topic/EditTopic/EditTopic";
import TopicDetail from "../pages/admin/Topic/TopicDetail/TopicDetail";
import TopicManage from "../pages/admin/Topic/TopicManage/TopicManage";
import TeacherTopicList from "../pages/teacher/Topic/TeacherTopicList/TeacherTopicList";
import TeacherListeningLessonList from "../pages/teacher/Topic/TeacherListeningLessonList/TeacherListeningLessonList";
import TeacherListeningLessonCreate from "../pages/teacher/Topic/TeacherListeningLessonCreate/TeacherListeningLessonCreate";
import TeacherListeningLessonDetail from "../pages/teacher/Topic/TeacherListeningLessonDetail/TeacherListeningLessonDetail";
import TeacherListeningLessonEdit from "../pages/teacher/Topic/TeacherListeningLessonEdit/TeacherListeningLessonEdit";
import AdminListeningLessonList from "../pages/admin/Topic/ListeningLesson/AdminListeningLessonList/AdminListeningLessonList";
import ListeningSentenceManage from "../pages/teacher/Topic/ListeningSentenceManage/ListeningSentenceManage";
import AdminListeningLessonDetail from "../pages/admin/Topic/ListeningLesson/AdminListeningLessonDetail/AdminListeningLessonDetail";
import AdminListeningLessonReview from "../pages/admin/Topic/ListeningLesson/AdminListeningLessonReview/AdminListeningLessonReview";
import ListeningPreview from "../pages/teacher/Topic/ListeningPreview/ListeningPreview";
import AdminListeningSentenceView from "../pages/admin/Topic/ListeningLesson/AdminListeningSentenceView/AdminListeningSentenceView";
import AdminListeningPreview from "../pages/admin/Topic/ListeningLesson/AdminListeningPreview/AdminListeningPreview";
import StudentTopicList from "../pages/student/Topic/StudentTopicList/StudentTopicList";
import StudentLessonList from "../pages/student/Topic/StudentLessonList/StudentLessonList";
import StudentListeningPractice from "../pages/student/Topic/StudentListeningPractice/StudentListeningPractice";
import StudentAIPractice from "../pages/student/AI/StudentAIPractice/StudentAIPractice";
import StudentAIPracticeCreate from "../pages/student/AI/StudentAIPracticeCreate/StudentAIPracticeCreate";
import StudentAIPracticeChat from "../pages/student/AI/StudentAIPracticeChat/StudentAIPracticeChat";
import AdminAIUsage from "../pages/admin/AIUsage/AdminAIUsage";
import StudentProfile from "../pages/student/StudentProfile/StudentProfile";
import PaymentHistoryPage from "../pages/admin/membershipPackage/PaymentHistoryPage/PaymentHistoryPage";

// ===== CONVERSATION — STUDENT =====
import StudentConversation from "../pages/student/Conversation/StudentConversation/StudentConversation";

// ===== LEADERBOARD — STUDENT =====
import Leaderboard from "../pages/student/Leaderboard/Leaderboard";

// ===== GRAMMAR — STUDENT =====
import StudentGrammarRoadmap from "../pages/student/Grammar/StudentGrammarRoadmap/StudentGrammarRoadmap";
import StudentGrammarTopicLayout from "../pages/student/Grammar/StudentGrammarTopicLayout/StudentGrammarTopicLayout";
import StudentGrammarTheory from "../pages/student/Grammar/StudentGrammarTopicLayout/StudentGrammarTheory/StudentGrammarTheory";
import StudentGrammarTip from "../pages/student/Grammar/StudentGrammarTopicLayout/StudentGrammarTip/StudentGrammarTip";
import StudentGrammarExample from "../pages/student/Grammar/StudentGrammarTopicLayout/StudentGrammarExample/StudentGrammarExample";
import StudentGrammarQuiz from "../pages/student/Grammar/StudentGrammarTopicLayout/StudentGrammarQuiz/StudentGrammarQuiz";
import StudentGrammarQuizPlay from "../pages/student/Grammar/StudentGrammarTopicLayout/StudentGrammarQuizPlay/StudentGrammarQuizPlay";
import StudentGrammarQuizResult from "../pages/student/Grammar/StudentGrammarTopicLayout/StudentGrammarQuizResult/StudentGrammarQuizResult";

// ===== GRAMMAR — TEACHER =====
import TeacherGrammarRoadmapList from "../pages/teacher/Grammar/TeacherGrammarRoadmapList/TeacherGrammarRoadmapList";
import TeacherGrammarTopicList from "../pages/teacher/Grammar/TeacherGrammarTopicList/TeacherGrammarTopicList";
import TeacherGrammarTopicForm from "../pages/teacher/Grammar/TeacherGrammarTopicForm/TeacherGrammarTopicForm";
import TeacherGrammarTopicLayout from "../pages/teacher/Grammar/TeacherGrammarTopicLayout/TeacherGrammarTopicLayout";
import TeacherGrammarTheory from "../pages/teacher/Grammar/TeacherGrammarTopicLayout/TeacherGrammarTheory/TeacherGrammarTheory";
import TeacherGrammarTip from "../pages/teacher/Grammar/TeacherGrammarTopicLayout/TeacherGrammarTip/TeacherGrammarTip";
import TeacherGrammarExample from "../pages/teacher/Grammar/TeacherGrammarTopicLayout/TeacherGrammarExample/TeacherGrammarExample";
import TeacherGrammarHistory from "../pages/teacher/Grammar/TeacherGrammarTopicLayout/TeacherGrammarHistory/TeacherGrammarHistory";
import TeacherGrammarQuiz from "../pages/teacher/Grammar/TeacherGrammarTopicLayout/TeacherGrammarQuiz/TeacherGrammarQuiz";
import TeacherGrammarQuizEditor from "../pages/teacher/Grammar/TeacherGrammarTopicLayout/TeacherGrammarQuizEditor/TeacherGrammarQuizEditor";

// ===== GRAMMAR — ADMIN =====
import AdminGrammarRoadmapList from "../pages/admin/Grammar/AdminGrammarRoadmapList/AdminGrammarRoadmapList";
import AdminGrammarRoadmapForm from "../pages/admin/Grammar/AdminGrammarRoadmapForm/AdminGrammarRoadmapForm";
import AdminGrammarTopicList from "../pages/admin/Grammar/AdminGrammarTopicList/AdminGrammarTopicList";
import AdminGrammarTopicLayout from "../pages/admin/Grammar/AdminGrammarTopicLayout/AdminGrammarTopicLayout";
import AdminGrammarTheory from "../pages/admin/Grammar/AdminGrammarTopicLayout/AdminGrammarTheory/AdminGrammarTheory";
import AdminGrammarTip from "../pages/admin/Grammar/AdminGrammarTopicLayout/AdminGrammarTip/AdminGrammarTip";
import AdminGrammarExample from "../pages/admin/Grammar/AdminGrammarTopicLayout/AdminGrammarExample/AdminGrammarExample";
import AdminGrammarQuiz from "../pages/admin/Grammar/AdminGrammarTopicLayout/AdminGrammarQuiz/AdminGrammarQuiz";
import AdminGrammarTopicHistory from "../pages/admin/Grammar/AdminGrammarTopicLayout/AdminGrammarTopicHistory/AdminGrammarTopicLayout";
import AdminGrammarEditRequests from "../pages/admin/Grammar/AdminGrammarEditRequests/AdminGrammarEditRequests";
import AdminGrammarQuizDetail from "../pages/admin/Grammar/AdminGrammarTopicLayout/AdminGrammarQuizDetail/AdminGrammarQuizDetail";

// ✅ Cập nhật lại logic chuyển hướng theo yêu cầu
const DashboardRedirect = () => {
  const user = AuthStorage.getUser();
  if (!user) return <Navigate to="/login" replace />;

  const role = user.role || user.roleName;

  if (role === ROLES.ADMIN) {
    return <Navigate to="/dashboard/admin/index" replace />;
  }
  if (role === ROLES.TEACHER) {
    return <Navigate to="/dashboard/teacher/students" replace />; // Teacher -> Quản lý học sinh
  }

  // Mặc định là Student -> Từ vựng
  return <Navigate to="/dashboard/student/myvocabulary" replace />;
};

function AppRoutes() {
  const isAuthenticated = AuthStorage.isAuthenticated();
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<PrivateRoute />}>
        <Route path="/dashboard" element={<MainLayout />}>
          {/* ✅ Tự động chuyển hướng nếu vào đúng /dashboard */}
          <Route index element={<DashboardRedirect />} />

          {/* ==================== STUDENT ==================== */}
          <Route
            path="student"
            element={<RoleRoute allowedRoles={[ROLES.STUDENT]} />}
          >
            <Route path="myvocabulary" element={<MyVocabulary />} />
            <Route
              path="create-study-session"
              element={<CreateStudySession />}
            />
            <Route path="study-flash-card" element={<StudyFlashcard />} />

            <Route path="student-membership" element={<StudentMembership />} />

            <Route path="topics" element={<StudentTopicList />} />
            <Route
              path="topics/:topicId/lessons"
              element={<StudentLessonList />}
            />
            <Route
              path="topics/:topicId/lessons/:lessonId/preview"
              element={<StudentListeningPractice />}
            />
            <Route path="ai-practice" element={<StudentAIPractice />} />
            <Route
              path="ai-practice/create"
              element={<StudentAIPracticeCreate />}
            />
            <Route
              path="ai-practice/chat/:chatId"
              element={<StudentAIPracticeChat />}
            />

            {/* ===== CONVERSATION — STUDENT ===== */}
            <Route path="conversation" element={<StudentConversation />} />
            <Route
              path="conversation/:conversationId"
              element={<StudentConversation />}
            />
            <Route
              path="conversation/chat/:conversationId"
              element={<StudentConversation />}
            />

            <Route path="profile" element={<StudentProfile />} />

            <Route path="leaderboard" element={<Leaderboard />} />

            {/* ===== GRAMMAR — STUDENT ===== */}
            <Route path="grammar" element={<StudentGrammarRoadmap />} />

            <Route
              path="grammar/topics/:topicId"
              element={<StudentGrammarTopicLayout />}
            >
              <Route index element={<StudentGrammarTheory />} />
              <Route path="theory" element={<StudentGrammarTheory />} />
              <Route path="tips" element={<StudentGrammarTip />} />
              <Route path="examples" element={<StudentGrammarExample />} />
              <Route path="quiz" element={<StudentGrammarQuiz />} />
              <Route path="quiz/:quizId" element={<StudentGrammarQuizPlay />} />
              <Route
                path="quiz/:quizId/result"
                element={<StudentGrammarQuizResult />}
              />
            </Route>
          </Route>

          {/* ==================== TEACHER ==================== */}
          <Route
            path="teacher"
            element={<RoleRoute allowedRoles={[ROLES.TEACHER]} />}
          >
            <Route path="profile" element={<TeacherProfile />} />
            <Route path="vocabulary" element={<VocabularyManagement />} />
            <Route path="vocabulary/:id" element={<DictionaryDetail />} />
            <Route path="students" element={<StudentManagement />} />
            <Route path="create-student" element={<CreateStudent />} />
            <Route path="student-detail/:id" element={<StudentDetail />} />

            <Route path="topics" element={<TeacherTopicList />} />
            <Route
              path="topics/:topicId"
              element={<TeacherListeningLessonList />}
            />
            <Route
              path="topics/:topicId/listening-lessons/create"
              element={<TeacherListeningLessonCreate />}
            />
            <Route
              path="topics/:topicId/listening-lessons/:lessonId"
              element={<TeacherListeningLessonDetail />}
            />
            <Route
              path="topics/:topicId/listening-lessons/:lessonId/edit"
              element={<TeacherListeningLessonEdit />}
            />
            <Route
              path="topics/:topicId/listening-lessons/:lessonId/sentences"
              element={<ListeningSentenceManage />}
            />
            <Route
              path="topics/:topicId/listening-lessons/:lessonId/preview"
              element={<ListeningPreview />}
            />

            {/* ===== GRAMMAR — TEACHER ===== */}
            <Route path="grammar" element={<TeacherGrammarRoadmapList />} />
            <Route
              path="grammar/roadmaps/:roadmapId/topics"
              element={<TeacherGrammarTopicList />}
            />
            <Route
              path="grammar/roadmaps/:roadmapId/topics/create"
              element={<TeacherGrammarTopicForm />}
            />
            <Route
              path="grammar/roadmaps/:roadmapId/topics/:topicId/edit"
              element={<TeacherGrammarTopicForm />}
            />
            <Route
              path="grammar/topics/:topicId/quizzes/create"
              element={<TeacherGrammarQuizEditor />}
            />
            <Route
              path="grammar/topics/:topicId/quizzes/:quizId/edit"
              element={<TeacherGrammarQuizEditor />}
            />
            <Route
              path="grammar/topics/:topicId"
              element={<TeacherGrammarTopicLayout />}
            >
              <Route index element={<TeacherGrammarTheory />} />
              <Route path="theory" element={<TeacherGrammarTheory />} />
              <Route path="tips" element={<TeacherGrammarTip />} />
              <Route path="examples" element={<TeacherGrammarExample />} />
              <Route path="quiz" element={<TeacherGrammarQuiz />} />
              <Route path="history" element={<TeacherGrammarHistory />} />
            </Route>
          </Route>

          {/* ==================== ADMIN ==================== */}
          <Route
            path="admin"
            element={<RoleRoute allowedRoles={[ROLES.ADMIN]} />}
          >
            <Route path="profile" element={<AdminProfile />} />
            <Route path="index" element={<DashBoard />} />

            <Route path="vocabulary" element={<VocabularyManagement />} />
            <Route path="vocabulary/:id" element={<DictionaryDetail />} />
            <Route path="teachers" element={<TeacherManagement />} />
            <Route path="create-teacher" element={<CreateTeacher />} />
            <Route path="teacher-detail/:id" element={<TeacherDetail />} />

            <Route path="students" element={<StudentManagement />} />
            <Route path="create-student" element={<CreateStudent />} />
            <Route path="student-detail/:id" element={<StudentDetail />} />

            <Route
              path="membership-package"
              element={<MembershipPackageManage />}
            />
            <Route
              path="add-membership-package"
              element={<MembershipPackageAdd />}
            />
            <Route
              path="membership-package/:id"
              element={<MembershipPackageDetail />}
            />
            <Route
              path="membership-package/:id/edit"
              element={<MembershipPackageEdit />}
            />
            <Route path="payment-history" element={<PaymentHistoryPage />} />

            <Route path="level" element={<LevelManage />} />

            <Route path="topics" element={<TopicManage />} />
            <Route path="create-topic" element={<CreateTopic />} />
            <Route path="edit-topic/:id" element={<EditTopic />} />
            <Route path="topic/:id" element={<TopicDetail />} />

            <Route
              path="topics/:topicId/listening-lessons"
              element={<AdminListeningLessonList />}
            />
            <Route
              path="topics/:topicId/listening-lessons/:lessonId"
              element={<AdminListeningLessonDetail />}
            />
            <Route
              path="review/:lessonId"
              element={<AdminListeningLessonReview />}
            />
            <Route
              path="topics/:topicId/listening-lessons/:lessonId/view"
              element={<AdminListeningSentenceView />}
            />
            <Route
              path="topics/:topicId/listening-lessons/:lessonId/preview"
              element={<AdminListeningPreview />}
            />
            <Route path="ai-usage" element={<AdminAIUsage />} />

            {/* ===== GRAMMAR — ADMIN ===== */}
            <Route path="grammar" element={<AdminGrammarRoadmapList />} />
            <Route
              path="grammar/roadmaps/create"
              element={<AdminGrammarRoadmapForm />}
            />
            <Route
              path="grammar/roadmaps/:id/edit"
              element={<AdminGrammarRoadmapForm />}
            />
            <Route
              path="grammar/roadmaps/:roadmapId/topics"
              element={<AdminGrammarTopicList />}
            />
            <Route
              path="grammar/edit-requests"
              element={<AdminGrammarEditRequests />}
            />
            <Route
              path="grammar/topics/:topicId/quizzes/:quizId"
              element={<AdminGrammarQuizDetail />}
            />
            <Route
              path="grammar/topics/:topicId"
              element={<AdminGrammarTopicLayout />}
            >
              <Route index element={<AdminGrammarTheory />} />
              <Route path="theory" element={<AdminGrammarTheory />} />
              <Route path="tips" element={<AdminGrammarTip />} />
              <Route path="examples" element={<AdminGrammarExample />} />
              <Route path="quiz" element={<AdminGrammarQuiz />} />
              <Route path="history" element={<AdminGrammarTopicHistory />} />
            </Route>
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}

export default AppRoutes;
