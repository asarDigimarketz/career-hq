import * as React from "react";
import { Link } from "react-router-dom";
import { Button, Tabs, Tab, Divider } from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { Grid } from "../components/ui/feature-section";
import { EnquiryForm } from "../components/enquiry-form";
import { SearchBar } from "../components/search-bar";
import { CountryCard } from "../components/country-card";
import { UniversityCard } from "../components/university-card";
import { BlogCard } from "../components/blog-card";
import { AnimatedTestimonials } from "../components/ui/animated-testimonials";
import { HeroVideoDialog } from "../components/hero-video-dialog";
import { AnimatedTooltip } from "../components/ui/animated-tooltip";
import { ColourfulText } from "../components/ui/colourful-text";
import VenomBeam from "../components/ui/venom-beam.tsx";
import { AnimatedLogosCanopy } from "../components/ui/animated-logos-canopy";

export const HomePage: React.FC = () => {
  const [selected, setSelected] = React.useState("popular");
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    setIsLoaded(true);
  }, []);

  const countries = [
    {
      id: "us",
      name: "United States",
      imageId:
        "https://www.timeshighereducation.com/student/sites/default/files/harvard-university-campus.jpg",
      universities: 120,
      courses: 1500,
    },
    {
      id: "gb",
      name: "United Kingdom",
      imageId:
        "https://cdn.businessday.ng/wp-content/uploads/2025/02/Here-are-top-10-universities-in-the-UK.png",
      universities: 85,
      courses: 1200,
    },
    {
      id: "ca",
      name: "Canada",
      imageId:
        "https://tgsabroad.com/wp-content/uploads/2024/07/universities-in-canada.jpg",
      universities: 65,
      courses: 950,
    },
    {
      id: "au",
      name: "Australia",
      imageId:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeF4sjneW1ai1vAY2aQzibGdWHCa_fYNOoPg&s",
      universities: 45,
      courses: 780,
    },
  ];

  const universities = [
    {
      id: "harvard",
      name: "HUniversity of New Haven",
      location: "USA",
      imageId:
        "https://hems-assets.princetonreview.com/images/profilepics/1022974/101.jpg",
      countryId: "us",
      ranking: 1,
      courses: 120,
      tags: ["Ivy League", "Research"],
    },
    {
      id: "oxford",
      name: "Durham University",
      location: "UK",
      imageId:
        "https://pxl-duracuk.terminalfour.net/prod01/channel_4/things-to-do/media/things-to-do/durham-castle/durham_castle_005-1-1920X640.jpg",
      countryId: "gb",
      ranking: 2,
      courses: 95,
      tags: ["Russell Group", "Historic"],
    },
    {
      id: "toronto",
      name: "Alberta  University",
      location: "Canada",
      imageId:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuwYj1aBgf3YVfeBKx1hNFFB4Sgd9GOIbcLw&s",
      countryId: "ca",
      ranking: 18,
      courses: 87,
      tags: ["Research", "Urban"],
    },
    {
      id: "australia",
      name: "Equals International ",
      location: " Australia",
      imageId:
        "https://studyadelaide.com/storage/app/media/institutions/equals-international/equals-header-1300x460.jpg",
      countryId: "au",
      ranking: 33,
      courses: 76,
      tags: ["Group of Eight", "Research"],
    },
  ];

  const blogPosts = [
    {
      id: "post1",
      title: "How to Choose the Right University for Your Career Goals",
      excerpt:
        "Discover the key factors to consider when selecting a university that aligns with your long-term career aspirations.",
      imageId: "blog1",
      date: "June 15, 2023",
      author: "Sarah Johnson",
      category: "Study Abroad",
      readTime: "5 min read",
    },
    {
      id: "post2",
      title: "Scholarship Opportunities for International Students in 2023",
      excerpt:
        "Explore the top scholarship programs available for international students planning to study abroad this year.",
      imageId: "blog2",
      date: "May 28, 2023",
      author: "Michael Chen",
      category: "Scholarships",
      readTime: "7 min read",
    },
    {
      id: "post3",
      title: "Student Visa Guide: Requirements and Application Process",
      excerpt:
        "A comprehensive guide to understanding student visa requirements and navigating the application process successfully.",
      imageId: "blog3",
      date: "April 10, 2023",
      author: "Emma Wilson",
      category: "Visa",
      readTime: "8 min read",
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "MBA Student, Harvard Business School",
      content:
        "CareerHQ made my dream of studying at Harvard a reality. Their counselors provided personalized guidance throughout the application process, helping me secure a scholarship as well.",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3",
      rating: 5,
    },
    {
      name: "James Wilson",
      role: "Engineering Student, University of Toronto",
      content:
        "I was overwhelmed by the options until I found CareerHQ. They simplified the process and helped me find the perfect engineering program that matched my career goals.",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3",
      rating: 5,
    },
    {
      name: "Mei Lin",
      role: "Computer Science Student, University of Melbourne",
      content:
        "The visa application process seemed daunting, but CareerHQ's step-by-step guidance made it straightforward. I'm now thriving in my program in Australia!",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3",
      rating: 4,
    },
  ];

  const services = [
    {
      title: "University Selection",
      description:
        "Get expert guidance on choosing the right university based on your academic profile, career goals, and preferences.",
      icon: "lucide:building",
    },
    {
      title: "Visa Assistance",
      description:
        "Navigate the complex visa application process with our step-by-step guidance and documentation support.",
      icon: "lucide:file-check",
    },
    {
      title: "Scholarship Guidance",
      description:
        "Discover and apply for scholarships that match your profile to make your education more affordable.",
      icon: "lucide:award",
    },
    {
      title: "Application Support",
      description:
        "Get comprehensive assistance with university applications, including SOP, LOR, and resume preparation.",
      icon: "lucide:clipboard-check",
    },
    {
      title: "Test Preparation",
      description:
        "Access resources and guidance for standardized tests like IELTS, TOEFL, GRE, GMAT, and more.",
      icon: "lucide:book-open",
    },
    {
      title: "Career Counseling",
      description:
        "Receive personalized career counseling to align your education with your long-term professional goals.",
      icon: "lucide:briefcase",
    },
    {
      title: "Student Accommodation",
      description:
        "Find safe and comfortable accommodation options near your university with our housing assistance service.",
      icon: "lucide:home",
    },
    {
      title: "Cultural Integration",
      description:
        "Get support for adapting to your new environment with cultural orientation and local community connections.",
      icon: "lucide:globe",
    },
  ];

  const stats = [
    { value: "10,000+", label: "Students Placed", icon: "lucide:users" },
    { value: "95%", label: "Visa Success Rate", icon: "lucide:check-circle" },
    { value: "500+", label: "University Partners", icon: "lucide:building" },
    { value: "50+", label: "Countries Covered", icon: "lucide:globe" },
  ];

  return (
    <>
      {/* Hero Section */}
      {/* {/* <div className="min-h-screen w-full bg-white relative">
        {/* Dual Gradient Overlay Background */}
      {/* <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(229,231,235,0.8) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(229,231,235,0.8) 1px, transparent 1px),
              radial-gradient(circle 500px at 20% 80%, rgba(59,130,246,0.3), transparent),
              radial-gradient(circle 500px at 80% 20%, rgba(59,130,246,0.3), transparent)
            `,
            backgroundSize: "48px 48px, 48px 48px, 100% 100%, 100% 100%",
          }}
        /> 
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">  */}
      <VenomBeam className="relative z-10 ">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-neutral-900 to-neutral-700 dark:from-neutral-100 dark:to-neutral-400">
                  Your Gateway to <ColourfulText text="Global Education" />
                </h1>
                <p className="text-xl text-neutral-700 dark:text-neutral-300 mb-8">
                  Discover the perfect study abroad opportunities tailored to
                  your academic goals and career aspirations.
                </p>
                <div className="flex flex-wrap gap-4 mb-8">
                  <Button
                    as={Link}
                    to="/study-abroad"
                    color="primary"
                    size="lg"
                    endContent={<Icon icon="lucide:arrow-right" />}
                    className="font-medium"
                  >
                    Explore Programs
                  </Button>
                  <Button
                    as={Link}
                    to="/contact"
                    variant="flat"
                    color="primary"
                    size="lg"
                    startContent={<Icon icon="lucide:calendar" />}
                    className="font-medium"
                  >
                    Free Consultation
                  </Button>
                </div>

                <div className="flex items-center justify-start gap-2 mb-8">
                  <p className="text-sm text-foreground-500 mr-4 ">
                    Popular Destinations:
                  </p>
                  <AnimatedTooltip
                    items={[
                      {
                        id: 1,
                        name: "United States",
                        designation: "120 Universities • 1500 Courses",
                        image: "https://flagcdn.com/w80/us.png",
                      },
                      {
                        id: 2,
                        name: "United Kingdom",
                        designation: "85 Universities • 1200 Courses",
                        image: "https://flagcdn.com/w80/gb.png",
                      },
                      {
                        id: 3,
                        name: "Canada",
                        designation: "65 Universities • 950 Courses",
                        image: "https://flagcdn.com/w80/ca.png",
                      },
                      {
                        id: 4,
                        name: "Australia",
                        designation: "45 Universities • 780 Courses",
                        image: "https://flagcdn.com/w80/au.png",
                      },
                      {
                        id: 5,
                        name: "Germany",
                        designation: "80 Universities • 1100 Courses",
                        image: "https://flagcdn.com/w80/de.png",
                      },
                      {
                        id: 6,
                        name: "New Zealand",
                        designation: "30 Universities • 450 Courses",
                        image: "https://flagcdn.com/w80/nz.png",
                      },
                      {
                        id: 7,
                        name: "Ireland",
                        designation: "35 Universities • 500 Courses",
                        image: "https://flagcdn.com/w80/ie.png",
                      },
                      {
                        id: 10,
                        name: "France",
                        designation: "55 Universities • 800 Courses",
                        image: "https://flagcdn.com/w80/fr.png",
                      },
                    ]}
                  />
                </div>

                <div className="flex flex-wrap gap-6">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                        <Icon icon={stat.icon} className="text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-lg">{stat.value}</p>
                        <p className="text-xs text-foreground-500">
                          {stat.label}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="relative"
            >
              <div className="relative z-10">
                <HeroVideoDialog
                  videoSrc="https://www.youtube.com/embed/t5akgsQsOSk?si=zke8LcRhw_75zT4X"
                  thumbnailSrc="https://www.timeshighereducation.com/student/sites/default/files/harvard-university-campus.jpg"
                  thumbnailAlt="Watch our welcome video"
                  animationStyle="from-center"
                  className="w-full rounded-lg shadow-xl overflow-hidden aspect-video"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary-100 rounded-full blur-2xl opacity-60 z-0"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary-100 rounded-full blur-2xl opacity-60 z-0"></div>
            </motion.div>
          </div>

          <div className="mt-12 md:mt-16">
            <SearchBar variant="hero" />
          </div>
        </div>
      </VenomBeam>

      {/* Popular Destinations Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                Popular Study Destinations
              </h2>
              <p className="text-foreground-500">
                Explore top countries for international education
              </p>
            </div>
            <Button
              as={Link}
              to="/study-abroad"
              variant="light"
              color="primary"
              endContent={<Icon icon="lucide:arrow-right" />}
              className="mt-4 md:mt-0"
            >
              View All Destinations
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {countries.map((country) => (
              <CountryCard
                key={country.id}
                id={country.id}
                name={country.name}
                imageId={country.imageId}
                universities={country.universities}
                courses={country.courses}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Top Universities Section */}
      <section className="py-16 bg-default-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">Top Universities</h2>
              <p className="text-foreground-500">
                Discover world-class educational institutions
              </p>
            </div>
            <Tabs
              selectedKey={selected}
              onSelectionChange={setSelected}
              variant="light"
              color="primary"
              radius="full"
              className="mt-4 md:mt-0"
            >
              <Tab key="popular" title="Popular" />
              <Tab key="ranked" title="Top Ranked" />
              <Tab key="affordable" title="Affordable" />
            </Tabs>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {universities.map((university) => (
              <UniversityCard
                key={university.id}
                id={university.id}
                name={university.name}
                location={university.location}
                imageId={university.imageId}
                countryId={university.countryId}
                ranking={university.ranking}
                courses={university.courses}
                tags={university.tags}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button
              as={Link}
              to="/study-abroad"
              color="primary"
              variant="flat"
              size="lg"
              endContent={<Icon icon="lucide:arrow-right" />}
            >
              Explore All Universities
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      {/* Services Section */}
      <section className="py-20 lg:py-40 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50/30 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Our Services
            </h2>
            <p className="text-foreground-600 max-w-2xl mx-auto text-lg">
              We provide comprehensive support for your international education
              journey, from university selection to visa processing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="relative bg-white dark:bg-gray-800 p-8 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700"
              >
                <Grid size={20} />
                <div className="relative z-20 mb-6 transform transition-transform group-hover:scale-110 duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-800/30 flex items-center justify-center">
                    <Icon
                      icon={service.icon}
                      className="h-6 w-6 text-primary-600 dark:text-primary-400"
                    />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-primary-900 dark:text-primary-100 relative z-20 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-base font-normal relative z-20 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                Ready to Start Your International Education Journey?
              </h2>
              <p className="text-white/90 mb-6">
                Our expert counselors are ready to guide you through every step
                of the process. Schedule a free consultation today.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  as={Link}
                  to="/contact"
                  color="default"
                  variant="solid"
                  size="lg"
                  startContent={<Icon icon="lucide:calendar" />}
                  className="font-medium bg-white text-primary"
                >
                  Book Free Consultation
                </Button>
                <Button
                  as={Link}
                  to="/about"
                  variant="bordered"
                  size="lg"
                  className="font-medium text-white border-white"
                >
                  Learn More About Us
                </Button>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <EnquiryForm
                title="Get Started Today"
                subtitle="Fill out this form and our education experts will get back to you within 24 hours."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 relative overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(229,231,235,0.8) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(229,231,235,0.8) 1px, transparent 1px),
              radial-gradient(circle 500px at 20% 80%, rgba(59,130,246,0.3), transparent),
              radial-gradient(circle 500px at 80% 20%, rgba(59,130,246,0.3), transparent)
            `,
            backgroundSize: "48px 48px, 48px 48px, 100% 100%, 100% 100%",
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Student Success Stories</h2>
            <p className="text-foreground-500 max-w-2xl mx-auto">
              Hear from our students who have successfully achieved their
              international education goals with our guidance.
            </p>
          </div>

          <AnimatedTestimonials
            data={testimonials}
            className="py-8"
            cardClassName="bg-white/90 dark:bg-gray-800/90 shadow-lg backdrop-blur-sm"
          />

          <div className="mt-10 text-center">
            <Button
              as={Link}
              to="/testimonials"
              color="primary"
              variant="flat"
              endContent={<Icon icon="lucide:arrow-right" />}
            >
              View More Success Stories
            </Button>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">Latest from Our Blog</h2>
              <p className="text-foreground-500">
                Insights and guides for international students
              </p>
            </div>
            <Button
              as={Link}
              to="/blog"
              variant="light"
              color="primary"
              endContent={<Icon icon="lucide:arrow-right" />}
              className="mt-4 md:mt-0"
            >
              View All Articles
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <BlogCard
                key={post.id}
                id={post.id}
                title={post.title}
                excerpt={post.excerpt}
                imageId={post.imageId}
                date={post.date}
                author={post.author}
                category={post.category}
                readTime={post.readTime}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-default-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Our University Partners</h2>
            <p className="text-foreground-500 max-w-2xl mx-auto">
              We collaborate with leading universities and institutions
              worldwide to provide you with the best opportunities.
            </p>
          </div>

          <AnimatedLogosCanopy
            data={[
              {
                name: "Berlin School of Business and Innovation (BSBI), Berlin and Hamburg",
                logo: "https://student-cms.prd.timeshighereducation.com/sites/default/files/inline-images/BSBI%20NEW%20LOGO.png",
              },
              {
                name: "Toi Ohomai Institute of Technology, New Zealand",
                logo: "https://www.toiohomai.ac.nz/sites/default/files/images/uploaded/TOI%20OHOMAI%20WM_Wordmark%20B%20LT_RGB.jpg",
              },
              {
                name: "University of Alberta",
                logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmn5W_r8FMOFOWPDiP92kGfPXmkxM1u6PY9A&s",
              },
              {
                name: "Equals International, Australia",
                logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ78kFjobut3y6CACKTJmLhsBe6Tyf_vrLYFA&s",
              },
              {
                name: "University of New Haven, USA",
                logo: "https://upload.wikimedia.org/wikipedia/en/5/55/University_of_New_Haven_seal.png",
              },
              {
                name: "NEOMA Business School, France",
                logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/NEOMA_LOGOTYPE_RVB.jpg/1200px-NEOMA_LOGOTYPE_RVB.jpg",
              },
            ]}
            className="py-8"
            cardClassName="bg-white/90 dark:bg-gray-800/90"
            repeat={4}
          />

          <div className="mt-10 text-center">
            <Button
              as={Link}
              to="/study-abroad"
              color="primary"
              variant="flat"
              endContent={<Icon icon="lucide:arrow-right" />}
            >
              Explore All Partner Universities
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};
