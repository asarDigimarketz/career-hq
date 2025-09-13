import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  Button,
  Card,
  CardHeader,
  CardBody,
  Divider,
  Breadcrumbs,
  BreadcrumbItem,
  Chip,
  Input,
  Avatar,
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { BlogCard } from "../components/blog-card";

type BlogPostPageParams = {
  postId: string;
};

export const BlogPostPage: React.FC = () => {
  const { postId } = useParams() as BlogPostPageParams;

  // Mock data - in a real application, this would come from an API
  const blogPost = React.useMemo(() => {
    const posts: Record<string, any> = {
      post1: {
        id: "post1",
        title: "How to Choose the Right University for Your Career Goals",
        excerpt:
          "Discover the key factors to consider when selecting a university that aligns with your long-term career aspirations.",
        imageId: "blog1",
        date: "June 15, 2023",
        author: "Sarah Johnson",
        authorRole: "Education Counselor",
        authorImageId: "author1",
        category: "Study Abroad",
        readTime: "5 min read",
        content: [
          {
            type: "paragraph",
            text: "Choosing the right university is one of the most important decisions you'll make in your educational journey. The institution you select can significantly impact your career trajectory, professional network, and personal growth. While rankings and reputation are important factors, they shouldn't be the only criteria guiding your decision.",
          },
          {
            type: "heading",
            text: "Align with Your Career Aspirations",
          },
          {
            type: "paragraph",
            text: "Begin by clarifying your career goals. Are you aiming for a specific industry? Do you plan to work internationally? Different universities have strengths in different fields. For instance, if you're interested in technology and entrepreneurship, universities with strong connections to tech hubs and startup ecosystems might be more beneficial than those with traditional academic excellence but fewer industry connections.",
          },
          {
            type: "paragraph",
            text: "Research the alumni network and career outcomes of graduates from your program of interest. Universities often publish employment statistics that can give you insights into where graduates end up working and in what roles.",
          },
          {
            type: "heading",
            text: "Consider Program Structure and Specializations",
          },
          {
            type: "paragraph",
            text: "Look beyond the general degree title and examine the curriculum in detail. Does the program offer specializations or electives that align with your interests? Is there flexibility to customize your learning path? Some universities offer interdisciplinary programs that can be valuable if your career goals span multiple fields.",
          },
          {
            type: "paragraph",
            text: "Also consider the teaching methodology. Some programs emphasize theoretical knowledge, while others focus on practical applications. Depending on your learning style and career goals, one approach may be more beneficial than the other.",
          },
          {
            type: "heading",
            text: "Evaluate Practical Learning Opportunities",
          },
          {
            type: "paragraph",
            text: "Universities that offer internships, co-op programs, industry projects, and research opportunities provide valuable hands-on experience that can enhance your employability. These practical experiences often lead to job offers and help you build a professional network before graduation.",
          },
          {
            type: "paragraph",
            text: "Look for universities with strong industry connections in your field of interest. These connections often translate into guest lectures, networking events, recruitment opportunities, and mentorship programs.",
          },
          {
            type: "heading",
            text: "Research Faculty Expertise",
          },
          {
            type: "paragraph",
            text: "The expertise and research interests of faculty members can significantly impact your learning experience. If you have specific areas of interest within your field, look for universities with professors who are active researchers or practitioners in those areas.",
          },
          {
            type: "paragraph",
            text: "Don't hesitate to reach out to faculty members with questions about their research or teaching. Their responsiveness and willingness to engage with prospective students can give you insights into the academic culture of the institution.",
          },
          {
            type: "heading",
            text: "Consider Location and Global Opportunities",
          },
          {
            type: "paragraph",
            text: "The location of your university can impact your career opportunities. Universities in major cities often have stronger connections with industries and offer more internship and job opportunities. However, they may also come with a higher cost of living.",
          },
          {
            type: "paragraph",
            text: "If you're interested in an international career, look for universities with strong global connections, exchange programs, and a diverse student body. International exposure during your studies can be invaluable for developing cross-cultural competencies that are highly valued in today's global workplace.",
          },
          {
            type: "heading",
            text: "Evaluate Support Services and Resources",
          },
          {
            type: "paragraph",
            text: "The availability and quality of career services, academic support, and other resources can significantly impact your university experience and outcomes. Universities with robust career centers, alumni mentorship programs, and industry-specific career fairs can provide valuable support in your job search.",
          },
          {
            type: "paragraph",
            text: "For students with specific needs or interests, specialized support services can be crucial. This might include entrepreneurship centers, research facilities, disability services, or mental health resources.",
          },
          {
            type: "heading",
            text: "Consider Financial Factors",
          },
          {
            type: "paragraph",
            text: "While it's important not to make decisions solely based on cost, financial considerations are practical realities for most students. Research scholarship opportunities, financial aid packages, and the return on investment (ROI) for your chosen program.",
          },
          {
            type: "paragraph",
            text: "Some universities offer generous scholarships for international students or have lower tuition fees while maintaining high educational standards. Consider the total cost of attendance, including living expenses, and weigh it against the potential career outcomes and earning potential.",
          },
          {
            type: "heading",
            text: "Conclusion",
          },
          {
            type: "paragraph",
            text: "Choosing the right university requires careful consideration of multiple factors beyond rankings and reputation. By aligning your choice with your career goals, researching program structures, evaluating practical learning opportunities, considering faculty expertise, location, support services, and financial factors, you can make an informed decision that sets you up for success in your chosen career path.",
          },
          {
            type: "paragraph",
            text: 'Remember that the "right" university is highly individual and depends on your specific goals, preferences, and circumstances. Take the time to research thoroughly, visit campuses if possible, speak with current students and alumni, and consult with education counselors who can provide personalized guidance based on your profile and aspirations.',
          },
        ],
      },
      post2: {
        id: "post2",
        title: "Scholarship Opportunities for International Students in 2023",
        excerpt:
          "Explore the top scholarship programs available for international students planning to study abroad this year.",
        imageId: "blog2",
        date: "May 28, 2023",
        author: "Michael Chen",
        authorRole: "Scholarship Advisor",
        authorImageId: "author2",
        category: "Scholarships",
        readTime: "7 min read",
        content: [
          {
            type: "paragraph",
            text: "Financing your international education can be one of the biggest challenges when planning to study abroad. Fortunately, numerous scholarship opportunities are available specifically for international students. In this article, we'll explore some of the top scholarship programs for 2023, categorized by region and type.",
          },
          {
            type: "heading",
            text: "Global Scholarship Programs",
          },
          {
            type: "paragraph",
            text: "These scholarship programs are available to students from multiple countries and for study in various destinations.",
          },
          {
            type: "paragraph",
            text: "1. Fulbright Foreign Student Program: One of the most prestigious scholarship programs, offering funding for graduate students, young professionals, and artists from abroad to study in the United States.",
          },
          {
            type: "paragraph",
            text: "2. Chevening Scholarships: Funded by the UK government, these scholarships support outstanding emerging leaders from around the world to pursue one-year master's degrees in the UK.",
          },
          {
            type: "paragraph",
            text: "3. DAAD Scholarships: The German Academic Exchange Service offers scholarships for international students to study in Germany at various academic levels.",
          },
          {
            type: "heading",
            text: "Country-Specific Scholarship Programs",
          },
          {
            type: "paragraph",
            text: "Many countries offer scholarships specifically for international students coming to study in their institutions.",
          },
          {
            type: "paragraph",
            text: "1. United States: Besides Fulbright, look into university-specific scholarships, which often provide substantial funding. The Hubert Humphrey Fellowship Program and the Foreign Fulbright Student Program are also notable options.",
          },
          {
            type: "paragraph",
            text: "2. United Kingdom: In addition to Chevening, explore the Commonwealth Scholarships, GREAT Scholarships, and university-specific scholarships at institutions like Oxford and Cambridge.",
          },
          {
            type: "paragraph",
            text: "3. Canada: The Vanier Canada Graduate Scholarships, Trudeau Foundation Scholarships, and provincial government scholarships offer significant funding for international students.",
          },
          {
            type: "heading",
            text: "Field-Specific Scholarships",
          },
          {
            type: "paragraph",
            text: "Some scholarships target students in specific fields of study, which can be less competitive due to their specialized nature.",
          },
          {
            type: "paragraph",
            text: "1. STEM Fields: The IBM Ph.D. Fellowship Program, Google Women Techmakers Scholars Program, and Microsoft Research PhD Fellowship offer funding for students in science, technology, engineering, and mathematics.",
          },
          {
            type: "paragraph",
            text: "2. Business and Economics: The Rotary Peace Fellowship, INSEAD MBA Scholarships, and HEC Paris MBA Scholarships provide funding for business education.",
          },
          {
            type: "paragraph",
            text: "3. Arts and Humanities: The Erasmus Mundus Joint Master Degrees, UNESCO/Japan Young Researchers' Fellowship Programme, and various country-specific cultural exchange scholarships support students in these fields.",
          },
          {
            type: "heading",
            text: "Tips for Scholarship Applications",
          },
          {
            type: "paragraph",
            text: "1. Start early: Many scholarship applications open 6-12 months before the academic year begins. Create a timeline and prepare your documents well in advance.",
          },
          {
            type: "paragraph",
            text: "2. Tailor your application: Customize your personal statement and research proposal for each scholarship, highlighting how your goals align with the scholarship's mission.",
          },
          {
            type: "paragraph",
            text: "3. Strengthen your profile: Engage in extracurricular activities, volunteer work, research, or internships relevant to your field to make your application stand out.",
          },
          {
            type: "paragraph",
            text: "4. Prepare strong recommendations: Choose recommenders who know you well and can speak specifically about your achievements and potential. Provide them with information about the scholarship and your goals.",
          },
          {
            type: "paragraph",
            text: "5. Perfect your English: Many scholarships require strong English language skills. Take standardized tests like IELTS or TOEFL and aim for high scores.",
          },
          {
            type: "heading",
            text: "Conclusion",
          },
          {
            type: "paragraph",
            text: "While competition for international scholarships is fierce, with careful planning, research, and preparation, you can increase your chances of securing funding for your studies abroad. Remember to apply for multiple scholarships to maximize your opportunities and consider alternative funding sources such as grants, assistantships, and part-time work where permitted.",
          },
          {
            type: "paragraph",
            text: "At CareerHQ, our scholarship advisors can provide personalized guidance on scholarship opportunities that match your academic profile, career goals, and chosen study destination. Contact us for a consultation to develop a comprehensive scholarship application strategy.",
          },
        ],
      },
    };

    return (
      posts[postId] || {
        id: "unknown",
        title: "Article Not Found",
        excerpt: "The requested article could not be found.",
        imageId: "default",
        date: "",
        author: "",
        authorRole: "",
        authorImageId: "",
        category: "",
        readTime: "",
        content: [
          {
            type: "paragraph",
            text: "The article you are looking for may have been moved or deleted.",
          },
        ],
      }
    );
  }, [postId]);

  // Related posts - in a real application, this would be based on category, tags, etc.
  const relatedPosts = React.useMemo(() => {
    return [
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
      {
        id: "post5",
        title:
          "How to Write a Winning Statement of Purpose for University Applications",
        excerpt:
          "Learn the essential elements of a compelling statement of purpose that can strengthen your university application.",
        imageId: "blog5",
        date: "February 15, 2023",
        author: "Priya Sharma",
        category: "Application Tips",
        readTime: "9 min read",
      },
      {
        id: "post9",
        title: "Post-Graduation Work Opportunities Around the World",
        excerpt:
          "A comparison of work rights and pathways to permanent residency for international graduates in different countries.",
        imageId: "blog9",
        date: "November 18, 2022",
        author: "Mei Lin",
        category: "Career",
        readTime: "9 min read",
      },
    ].filter((post) => post.id !== postId);
  }, [postId]);

  const sharePost = () => {
    if (navigator.share) {
      navigator
        .share({
          title: blogPost.title,
          text: blogPost.excerpt,
          url: window.location.href,
        })
        .catch((error) => console.log("Error sharing", error));
    } else {
      // Fallback for browsers that don't support the Web Share API
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => alert("Link copied to clipboard!"))
        .catch((error) => console.log("Error copying to clipboard", error));
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary-50 to-white py-12 md:py-16">
        <div className="absolute inset-0 hero-pattern opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Breadcrumbs className="mb-6">
            <BreadcrumbItem as={Link} to="/">
              Home
            </BreadcrumbItem>
            <BreadcrumbItem as={Link} to="/blog">
              Blog
            </BreadcrumbItem>
            <BreadcrumbItem>{blogPost.title}</BreadcrumbItem>
          </Breadcrumbs>

          <div className="max-w-3xl ">
            <Chip color="primary" variant="flat" className="mb-4">
              {blogPost.category}
            </Chip>
            <h1 className="text-3xl md:text-4xl font-bold mb-6">
              {blogPost.title}
            </h1>

            <div className="flex items-center gap-4 mb-8">
              <Avatar
                src={`https://img.heroui.chat/image/avatar?w=100&h=100&u=${blogPost.authorImageId}`}
                className="w-12 h-12"
              />
              <div>
                <p className="font-medium">{blogPost.author}</p>
                <div className="flex items-center gap-4 text-foreground-500 text-sm">
                  <span>{blogPost.authorRole}</span>
                  <div className="flex items-center gap-1">
                    <Icon icon="lucide:calendar" size={14} />
                    <span>{blogPost.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon icon="lucide:clock" size={14} />
                    <span>{blogPost.readTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Content Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="max-w-3xl">
                <div className="mb-8 rounded-lg overflow-hidden">
                  <img
                    src={`https://img.heroui.chat/image/places?w=1200&h=600&u=${blogPost.imageId}`}
                    alt={blogPost.title}
                    className="w-full h-auto"
                  />
                </div>

                <article className="prose prose-lg max-w-none">
                  {blogPost.content.map((section, index) => {
                    if (section.type === "heading") {
                      return (
                        <h2
                          key={index}
                          className="text-2xl font-semibold mt-8 mb-4"
                        >
                          {section.text}
                        </h2>
                      );
                    } else if (section.type === "paragraph") {
                      return (
                        <p
                          key={index}
                          className="text-foreground-600 mb-4 leading-relaxed"
                        >
                          {section.text}
                        </p>
                      );
                    }
                    return null;
                  })}
                </article>

                <Divider className="my-8" />

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Avatar
                      src={`https://img.heroui.chat/image/avatar?w=100&h=100&u=${blogPost.authorImageId}`}
                      className="w-12 h-12"
                    />
                    <div>
                      <p className="font-medium">{blogPost.author}</p>
                      <p className="text-foreground-500 text-sm">
                        {blogPost.authorRole}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="flat"
                      color="primary"
                      startContent={<Icon icon="lucide:share-2" />}
                      onPress={sharePost}
                    >
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <Card className="border border-default-200 sticky top-24">
                <CardBody className="p-6">
                  <h3 className="text-xl font-semibold mb-4">
                    Get Expert Guidance
                  </h3>
                  <p className="text-foreground-500 mb-6">
                    Need personalized advice for your study abroad journey? Our
                    education counselors are here to help.
                  </p>
                  <Button
                    as={Link}
                    to="/contact"
                    color="primary"
                    fullWidth
                    startContent={<Icon icon="lucide:calendar" />}
                  >
                    Book Free Consultation
                  </Button>
                </CardBody>
              </Card>

              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Related Articles</h3>
                <div className="space-y-6">
                  {relatedPosts.map((post) => (
                    <Card
                      key={post.id}
                      isPressable
                      as={Link}
                      to={`/blog/${post.id}`}
                      className="border border-default-200"
                    >
                      <CardBody className="p-0">
                        <div className="flex gap-4">
                          <div className="w-24 h-24 flex-shrink-0">
                            <img
                              src={`https://img.heroui.chat/image/places?w=200&h=200&u=${post.imageId}`}
                              alt={post.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="py-2 pr-2">
                            <p className="text-xs text-foreground-500 mb-1">
                              {post.category}
                            </p>
                            <h4 className="text-sm font-medium line-clamp-2 mb-1">
                              {post.title}
                            </h4>
                            <p className="text-xs text-foreground-500">
                              {post.readTime}
                            </p>
                          </div>
                        </div>
                      </CardBody>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Study Abroad",
                    "Scholarships",
                    "Visa",
                    "Application Tips",
                    "Student Life",
                    "Career",
                    "Test Preparation",
                  ].map((category) => (
                    <Chip
                      key={category}
                      as={Link}
                      to={`/blog?category=${category
                        .toLowerCase()
                        .replace(" ", "-")}`}
                      variant="flat"
                      color="default"
                      className="cursor-pointer"
                    >
                      {category}
                    </Chip>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More Articles Section */}
      <section className="py-16 bg-default-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
            <h2 className="text-3xl font-bold mb-2 md:mb-0">More Articles</h2>
            <Button
              as={Link}
              to="/blog"
              variant="light"
              color="primary"
              endContent={<Icon icon="lucide:arrow-right" />}
            >
              View All Articles
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((post) => (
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

      {/* Newsletter Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-3">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-foreground-500 mb-8">
              Stay updated with the latest articles, resources, and study abroad
              opportunities
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                placeholder="Enter your email"
                type="email"
                size="lg"
                className="flex-grow"
              />
              <Button color="primary" size="lg" className="sm:flex-shrink-0">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
