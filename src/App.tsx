import React from 'react';
import { Switch, Route } from 'react-router-dom';
import { Navbar } from './components/navbar';
import { Footer } from './components/footer';
import { HomePage } from './pages/home';
import { AboutPage } from './pages/about';
import { StudyAbroadPage } from './pages/study-abroad';
import { CountryPage } from './pages/country';
import { UniversityPage } from './pages/university';
import { CoursePage } from './pages/course';
import { BlogPage } from './pages/blog';
import { BlogPostPage } from './pages/blog-post';
import { ContactPage } from './pages/contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Switch>
          <Route exact path="/" component={HomePage} />
          <Route path="/about" component={AboutPage} />
          <Route exact path="/study-abroad" component={StudyAbroadPage} />
          <Route exact path="/study-abroad/:countryId" component={CountryPage} />
          <Route exact path="/study-abroad/:countryId/:universityId" component={UniversityPage} />
          <Route path="/study-abroad/:countryId/:universityId/:courseId" component={CoursePage} />
          <Route exact path="/blog" component={BlogPage} />
          <Route path="/blog/:postId" component={BlogPostPage} />
          <Route path="/contact" component={ContactPage} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
};

export default App;