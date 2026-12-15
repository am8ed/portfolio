// Static view registry used only by the prerender build (src/entry-server.jsx).
// The client keeps React.lazy + code splitting; this file exists so the build
// can render every route to real HTML instead of a Suspense fallback, which is
// what crawlers without JavaScript receive.
import Home from './Home.jsx';
import About from './About.jsx';
import ProjectsIndex from './ProjectsIndex.jsx';
import CaseStudy3atlan from './CaseStudy3atlan.jsx';
import CaseStudyWaSender from './CaseStudyWaSender.jsx';
import CaseStudyShamtours from './CaseStudyShamtours.jsx';
import Services from './Services.jsx';
import Insights from './Insights.jsx';
import Contact from './Contact.jsx';
import NotFound from './NotFound.jsx';

export const STATIC_VIEWS = {
  '/': Home,
  '/about': About,
  '/projects': ProjectsIndex,
  '/projects/3atlan': CaseStudy3atlan,
  '/projects/wa-sender': CaseStudyWaSender,
  '/projects/shamtours': CaseStudyShamtours,
  '/services': Services,
  '/web-development': Services,
  '/digital-marketing': Services,
  '/insights': Insights,
  '/contact': Contact,
  __notFound: NotFound
};
