import React from "react";
import { Link } from "react-router-dom";
import { Button, Input, Chip, Tabs, Tab } from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { BlogCard } from "../components/blog-card";

export const BlogPage: React.FC = () => {
  const [selected, setSelected] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");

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
    {
      id: "post4",
      title:
        "Top 10 Most Affordable Study Destinations for International Students",
      excerpt:
        "Looking for quality education without breaking the bank? Discover the most affordable countries for international students.",
      imageId: "blog4",
      date: "March 22, 2023",
      author: "David Kim",
      category: "Study Abroad",
      readTime: "6 min read",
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
      id: "post6",
      title: "Balancing Work and Study: Tips for International Students",
      excerpt:
        "Practical advice for managing part-time work alongside your studies while studying in a foreign country.",
      imageId: "blog6",
      date: "January 30, 2023",
      author: "James Wilson",
      category: "Student Life",
      readTime: "7 min read",
    },
    {
      id: "post7",
      title: "Preparing for Standardized Tests: IELTS, TOEFL, GRE, and GMAT",
      excerpt:
        "Strategies and resources to help you prepare effectively for the major standardized tests required for international admissions.",
      imageId: "blog7",
      date: "January 12, 2023",
      author: "Lisa Chen",
      category: "Test Preparation",
      readTime: "10 min read",
    },
    {
      id: "post8",
      title: "Cultural Adjustment: Overcoming Challenges When Studying Abroad",
      excerpt:
        "Tips for adapting to a new culture, making friends, and thriving in an unfamiliar environment as an international student.",
      imageId: "blog8",
      date: "December 5, 2022",
      author: "Carlos Rodriguez",
      category: "Student Life",
      readTime: "8 min read",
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
  ];

  const categories = [
    { id: "all", name: "All Categories" },
    { id: "study-abroad", name: "Study Abroad" },
    { id: "scholarships", name: "Scholarships" },
    { id: "visa", name: "Visa" },
    { id: "application-tips", name: "Application Tips" },
    { id: "student-life", name: "Student Life" },
    { id: "career", name: "Career" },
    { id: "test-preparation", name: "Test Preparation" },
  ];

  const filteredPosts = React.useMemo(() => {
    let filtered = blogPosts;

    // Filter by category
    if (selected !== "all") {
      filtered = filtered.filter(
        (post) => post.category.toLowerCase().replace(" ", "-") === selected
      );
    }

    // Filter by search query
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query) ||
          post.author.toLowerCase().includes(query) ||
          post.category.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [selected, searchQuery]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary-50 to-white py-16 md:py-24">
        <div className="absolute inset-0 hero-pattern opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Our <span className="text-gradient-primary">Blog</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-xl text-foreground-600 mb-8"
            >
              Insights, guides, and resources for your international education
              journey
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="max-w-md mx-auto"
            >
              <Input
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                startContent={
                  <Icon icon="lucide:search" className="text-default-400" />
                }
                isClearable
                onClear={() => setSearchQuery("")}
                size="lg"
                className="w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blog Posts Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-10 overflow-x-auto">
            <Tabs
              selectedKey={selected}
              onSelectionChange={setSelected}
              variant="light"
              color="primary"
              radius="full"
              classNames={{
                base: "justify-start",
                tabList: "w-full sm:w-auto",
              }}
            >
              {categories.map((category) => (
                <Tab key={category.id} title={category.name} />
              ))}
            </Tabs>
          </div>

          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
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
          ) : (
            <div className="text-center py-12">
              <Icon
                icon="lucide:search-x"
                className="text-foreground-400 text-5xl mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">No articles found</h3>
              <p className="text-foreground-500 mb-6">
                We couldn't find any articles matching your search criteria.
              </p>
              <Button
                color="primary"
                variant="flat"
                onPress={() => {
                  setSearchQuery("");
                  setSelected("all");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}

          {filteredPosts.length > 0 &&
            filteredPosts.length < blogPosts.length && (
              <div className="mt-12 text-center">
                <p className="text-foreground-500 mb-4">
                  Showing {filteredPosts.length} of {blogPosts.length} articles
                </p>
                <Button
                  color="primary"
                  variant="flat"
                  onPress={() => {
                    setSearchQuery("");
                    setSelected("all");
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}

          {/* Pagination - would be implemented with real data */}
          {filteredPosts.length >= 9 && (
            <div className="mt-12 flex justify-center">
              <Button
                color="primary"
                variant="flat"
                size="lg"
                endContent={<Icon icon="lucide:arrow-down" />}
              >
                Load More Articles
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-default-50">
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
