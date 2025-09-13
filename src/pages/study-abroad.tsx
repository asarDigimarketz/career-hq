import React from "react";
import { Link } from "react-router-dom";
import { Button, Card, CardBody, Tabs, Tab, Divider } from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { SearchBar } from "../components/search-bar";
import { CountryCard } from "../components/country-card";
import { EnquiryForm } from "../components/enquiry-form";

export const StudyAbroadPage: React.FC = () => {
  const [selected, setSelected] = React.useState("all");

  // Updated country list to match home.tsx style (two-letter ids and flagcdn images)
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
    {
      id: "de",
      name: "Germany",
      imageId:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-VdQ4CWvmsG-roJA_D5GYy9NVJ2FkeKPrQA&s",
      universities: 80,
      courses: 1100,
    },
    {
      id: "nz",
      name: "New Zealand",
      imageId:
        "https://www.studywithnewzealand.govt.nz/_next/image?url=https%3A%2F%2Fdownloads.ctfassets.net%2Fd5o6yop857fx%2F20Wr8IlHluonjPt91f0MdF%2F6bea36eb3b608d1a8e1ce617ff08089b%2FSite_hero__27__1-Enhanced-SR_1__1_dddd.png%3Fw%3D2560%26h%3D1440&w=828&q=75",
      universities: 30,
      courses: 450,
    },
    {
      id: "ie",
      name: "Ireland",
      imageId:
        "https://student-cms.prd.timeshighereducation.com/sites/default/files/styles/default/public/national-university-of-ireland-galway-aula-maxima-quadrangle.jpg?itok=cPl5yn_o",
      universities: 35,
      courses: 500,
    },
    {
      id: "fr",
      name: "France",
      imageId:
        "https://www.lingoda.com/blog/wp-content/uploads/2023/03/best-universities-in-france-e1680251654183.jpg",
      universities: 55,
      courses: 800,
    },
  ];

  const regions = [
    { id: "all", name: "All Regions" },
    { id: "north-america", name: "North America" },
    { id: "europe", name: "Europe" },
    { id: "asia-pacific", name: "Asia Pacific" },
    { id: "middle-east", name: "Middle East" },
  ];

  const filteredCountries = React.useMemo(() => {
    if (selected === "all") return countries;

    // region map adjusted to use two-letter country ids
    const regionMap: Record<string, string[]> = {
      "north-america": ["us", "ca"],
      europe: ["gb", "de", "fr", "ie"],
      "asia-pacific": ["au", "nz"],
      "middle-east": [],
    };

    return countries.filter((country) =>
      regionMap[selected]?.includes(country.id)
    );
  }, [selected]);

  const benefits = [
    {
      title: "Global Recognition",
      description:
        "Degrees from international universities are recognized worldwide, opening doors to global career opportunities.",
      icon: "lucide:award",
    },
    {
      title: "Cultural Exposure",
      description:
        "Experience diverse cultures, perspectives, and lifestyles that broaden your worldview and personal growth.",
      icon: "lucide:globe",
    },
    {
      title: "Career Advancement",
      description:
        "Gain a competitive edge in the job market with international experience and specialized knowledge.",
      icon: "lucide:briefcase",
    },
    {
      title: "Language Proficiency",
      description:
        "Immerse yourself in a foreign language environment, enhancing your communication skills and employability.",
      icon: "lucide:message-square",
    },
    {
      title: "Research Opportunities",
      description:
        "Access cutting-edge research facilities and collaborate with leading experts in your field of study.",
      icon: "lucide:microscope",
    },
    {
      title: "Networking",
      description:
        "Build a global network of peers, professors, and industry professionals that can benefit your future career.",
      icon: "lucide:users",
    },
  ];

  // wrapper to adapt Tabs onSelectionChange typing (Key can be number|string) -> we store string keys
  const handleTabChange = (key: React.Key) => {
    setSelected(String(key));
  };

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
              Study <span className="text-gradient-primary">Abroad</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-xl text-foreground-600 mb-8"
            >
              Explore top destinations, universities, and courses for your
              international education journey.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex justify-center"
            >
              <SearchBar variant="hero" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Countries Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">Study Destinations</h2>
              <p className="text-foreground-500">
                Explore top countries for international education
              </p>
            </div>
            <Tabs
              selectedKey={selected}
              onSelectionChange={handleTabChange}
              variant="light"
              color="primary"
              radius="full"
              className="mt-4 md:mt-0"
            >
              {regions.map((region) => (
                <Tab key={region.id} title={region.name} />
              ))}
            </Tabs>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCountries.map((country) => (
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

      {/* Benefits Section */}
      <section className="py-16 bg-default-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">
              Benefits of Studying Abroad
            </h2>
            <p className="text-foreground-500 max-w-2xl mx-auto">
              Discover how international education can transform your personal
              and professional growth
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <Card className="border border-default-200 h-full">
                  <CardBody className="p-6">
                    <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center mb-4">
                      <Icon
                        icon={benefit.icon}
                        className="text-primary text-xl"
                      />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-foreground-500">{benefit.description}</p>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Our Process</h2>
            <p className="text-foreground-500 max-w-2xl mx-auto">
              We guide you through every step of your international education
              journey
            </p>
          </div>

          <div className="relative">
            {/* Process line */}
            {/* <div className="hidden md:block absolute top-1/4 left-0 w-full h-0.5 bg-primary-200 transform -translate-y-1/2"></div> */}

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: 1,
                  title: "Consultation",
                  description:
                    "Meet with our expert counselors to discuss your academic background, career goals, and preferences.",
                  icon: "lucide:users",
                },
                {
                  step: 2,
                  title: "University & Course Selection",
                  description:
                    "Based on your profile, we help you select the right universities and courses that match your aspirations.",
                  icon: "lucide:building",
                },
                {
                  step: 3,
                  title: "Application Support",
                  description:
                    "We assist with application preparation, including SOP, LOR, resume, and other required documents.",
                  icon: "lucide:file-text",
                },
                {
                  step: 4,
                  title: "Visa & Pre-Departure",
                  description:
                    "Get comprehensive visa guidance and pre-departure orientation to ensure a smooth transition.",
                  icon: "lucide:plane-takeoff",
                },
              ].map((process, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="relative z-10"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-6 shadow-lg">
                      <span className="text-white font-bold text-xl">
                        {process.step}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-center">
                      {process.title}
                    </h3>
                    <p className="text-foreground-500 text-center">
                      {process.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-default-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-foreground-500 max-w-2xl mx-auto">
              Find answers to common questions about studying abroad
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {[
              {
                question:
                  "What are the general requirements for studying abroad?",
                answer:
                  "Requirements vary by country and university, but generally include academic transcripts, standardized test scores (like IELTS/TOEFL for English proficiency, GRE/GMAT for graduate programs), statement of purpose, letters of recommendation, and proof of financial support.",
              },
              {
                question: "How much does it cost to study abroad?",
                answer:
                  "Costs vary significantly depending on the country, university, and program. They include tuition fees, living expenses, health insurance, travel costs, and visa fees. Many countries offer scholarships and financial aid options for international students.",
              },
              {
                question: "When should I start the application process?",
                answer:
                  "Its recommended to start at least 12-18 months before your intended start date. This gives you enough time for research, standardized tests, application preparation, visa processing, and pre-departure arrangements.",
              },
              {
                question: "Can I work while studying abroad?",
                answer:
                  "Work regulations for international students vary by country. Many countries allow students to work part-time during the academic year and full-time during breaks, but there are usually restrictions on the number of hours.",
              },
              {
                question: "How can CareerHQ help with my study abroad journey?",
                answer:
                  "We provide comprehensive support including university selection, application guidance, scholarship information, visa assistance, pre-departure orientation, and post-arrival support to ensure a smooth transition to studying abroad.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="mb-6"
              >
                <Card className="border border-default-200">
                  <CardBody className="p-6">
                    <h3 className="text-lg font-semibold mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-foreground-500">{faq.answer}</p>
                  </CardBody>
                </Card>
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
                Ready to Begin Your International Education Journey?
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
                  to="/blog"
                  variant="bordered"
                  size="lg"
                  className="font-medium text-white border-white"
                >
                  Read Our Blog
                </Button>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <EnquiryForm
                title="Get Expert Guidance"
                subtitle="Fill out this form and our education experts will get back to you within 24 hours."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
