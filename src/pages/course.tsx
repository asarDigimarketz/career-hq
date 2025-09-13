import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  Button,
  Card,
  CardBody,
  Divider,
  Breadcrumbs,
  BreadcrumbItem,
  Chip,
  Tabs,
  Tab,
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { EnquiryForm } from "../components/enquiry-form";
import { useAllCourses } from "../hooks/useAllCourses";

interface CoursePageParams {
  countryId: string;
  universityId: string;
  courseId: string;
}

export const CoursePage: React.FC = () => {
  const { countryId, universityId, courseId } = useParams<CoursePageParams>();
  const [selected, setSelected] = React.useState("overview");

  const { getCourseById } = useAllCourses();

  const getScholarshipsByCountry = (countryId: string) => {
    const scholarshipMap: Record<string, string[]> = {
      "new-zealand": [
        "New Zealand International Scholarships",
        "University-specific scholarships",
      ],
      germany: [
        "DAAD Scholarships",
        "University Merit Scholarships",
        "Industry-specific scholarships",
      ],
      usa: [
        "Fulbright Program",
        "University Merit Scholarships",
        "Graduate Assistantships",
      ],
      uk: [
        "Chevening Scholarships",
        "Commonwealth Scholarships",
        "University-specific scholarships",
      ],
      canada: [
        "Vanier Canada Graduate Scholarships",
        "University-specific scholarships",
      ],
      australia: [
        "Australia Awards",
        "Endeavour Scholarships",
        "University-specific scholarships",
      ],
    };
    return scholarshipMap[countryId] || ["University-specific scholarships"];
  };

  // Mock data - in a real application, this would come from an API
  const courseData = React.useMemo(() => {
    // Use unified course system to find course by ID
    if (countryId && courseId) {
      const course = getCourseById(countryId, courseId);
      if (course) {
        return {
          name: course.programName,
          university: course.university,
          universityId: universityId,
          countryId: countryId,
          duration: course.duration,
          fee: course.yearlyTuitionFees,
          totalFee: course.yearlyTuitionFees,
          level: course.studyLevel || "Master's",
          intake: course.openIntakes.split(", "),
          description: `This ${course.programName} program at ${course.university} is designed to provide students with advanced knowledge and skills in their chosen field. Located at the ${course.campus} campus, this program offers a comprehensive curriculum that combines theoretical knowledge with practical application.`,
          eligibility: course.entryRequirements,
          curriculum: [
            "Core modules covering fundamental concepts and advanced topics",
            "Practical workshops and hands-on learning experiences",
            "Research project or thesis component",
            "Industry placement or internship opportunities",
          ],
          careerOutcomes: [
            "Senior management positions (30%)",
            "Consulting and advisory roles (25%)",
            "Research and development (20%)",
            "Government and public sector (15%)",
            "Entrepreneurship and startups (10%)",
          ],
          applicationDeadline:
            course.applicationDeadline ||
            `Applications open for ${course.intakeYear} intake`,
          scholarships: getScholarshipsByCountry(countryId),
          campus: course.campus,
          ieltsScore: course.ieltsScore,
          ieltsNoBandLessThan: course.ieltsNoBandLessThan,
          pteScore: course.pteScore,
          pteNoBandLessThan: course.pteNoBandLessThan,
          toeflScore: course.toeflScore,
          gmatScore: course.gmatScore,
          greScore: course.greScore,
          workExperience: course.workExperience,
          intakeYear: course.intakeYear,
        };
      }
    }

    // Fallback for unknown courses
    return {
      name: "Course Not Found",
      university: "Unknown University",
      universityId: universityId,
      countryId: countryId,
      duration: "N/A",
      fee: "N/A",
      totalFee: "N/A",
      level: "N/A",
      intake: [],
      description: "Course information not available",
      eligibility: "Information not available",
      curriculum: [],
      careerOutcomes: [],
      applicationDeadline: "Information not available",
      scholarships: [],
    };
  }, [countryId, universityId, courseId, getCourseById]);

  const countryName = React.useMemo(() => {
    const countries: Record<string, string> = {
      usa: "United States",
      uk: "United Kingdom",
      canada: "Canada",
      australia: "Australia",
      germany: "Germany",
      "new-zealand": "New Zealand",
      ireland: "Ireland",
      france: "France",
    };

    return countries[countryId] || "Unknown Country";
  }, [countryId]);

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
            <BreadcrumbItem as={Link} to="/study-abroad">
              Study Abroad
            </BreadcrumbItem>
            <BreadcrumbItem as={Link} to={`/study-abroad/${countryId}`}>
              {countryName}
            </BreadcrumbItem>
            <BreadcrumbItem
              as={Link}
              to={`/study-abroad/${countryId}/${universityId}`}
            >
              {courseData.university}
            </BreadcrumbItem>
            <BreadcrumbItem>{courseData.name}</BreadcrumbItem>
          </Breadcrumbs>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Chip color="primary" variant="flat">
                {courseData.level}
              </Chip>
              <Chip variant="flat">{courseData.duration}</Chip>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {courseData.name}
            </h1>

            <div className="flex items-center gap-2 text-foreground-500 mb-6">
              <Icon icon="lucide:building" />
              <span>{courseData.university}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="border border-default-200">
                <CardBody className="p-0">
                  <Tabs
                    selectedKey={selected}
                    onSelectionChange={setSelected}
                    variant="bordered"
                    color="primary"
                    classNames={{
                      tabList: "bg-default-50 p-0",
                      cursor: "bg-primary",
                      tab: "h-12",
                    }}
                    aria-label="Course tabs"
                  >
                    <Tab key="overview" title="Overview">
                      <div className="p-6">
                        <h2 className="text-xl font-semibold mb-4">
                          Course Overview
                        </h2>
                        <p className="text-foreground-600 mb-6">
                          {courseData.description}
                        </p>

                        <h3 className="text-lg font-semibold mb-3">
                          Key Information
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mt-1">
                              <Icon
                                icon="lucide:clock"
                                className="text-primary"
                              />
                            </div>
                            <div>
                              <p className="font-medium">Duration</p>
                              <p className="text-foreground-500">
                                {courseData.duration}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mt-1">
                              <Icon
                                icon="lucide:wallet"
                                className="text-primary"
                              />
                            </div>
                            <div>
                              <p className="font-medium">Tuition Fee</p>
                              <p className="text-foreground-500">
                                {courseData.fee}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mt-1">
                              <Icon
                                icon="lucide:calendar"
                                className="text-primary"
                              />
                            </div>
                            <div>
                              <p className="font-medium">Intake Months</p>
                              <p className="text-foreground-500">
                                {courseData.intake.join(", ")}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mt-1">
                              <Icon
                                icon="lucide:file-clock"
                                className="text-primary"
                              />
                            </div>
                            <div>
                              <p className="font-medium">
                                Application Deadline
                              </p>
                              <p className="text-foreground-500">
                                {courseData.applicationDeadline}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* English Requirements for New Zealand and German courses */}
                        {courseData.ieltsScore && (
                          <>
                            <h3 className="text-lg font-semibold mb-3">
                              English Language Requirements
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                              <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mt-1">
                                  <Icon
                                    icon="lucide:book-open"
                                    className="text-primary"
                                  />
                                </div>
                                <div>
                                  <p className="font-medium">IELTS</p>
                                  <p className="text-foreground-500">
                                    Overall: {courseData.ieltsScore}, No band
                                    less than: {courseData.ieltsNoBandLessThan}
                                  </p>
                                </div>
                              </div>
                              {courseData.pteScore && (
                                <div className="flex items-start gap-3">
                                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mt-1">
                                    <Icon
                                      icon="lucide:book-open"
                                      className="text-primary"
                                    />
                                  </div>
                                  <div>
                                    <p className="font-medium">PTE Academic</p>
                                    <p className="text-foreground-500">
                                      Overall: {courseData.pteScore}, No band
                                      less than:{" "}
                                      {courseData.pteNoBandLessThan || "N/A"}
                                    </p>
                                  </div>
                                </div>
                              )}
                              {courseData.toeflScore && (
                                <div className="flex items-start gap-3">
                                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mt-1">
                                    <Icon
                                      icon="lucide:book-open"
                                      className="text-primary"
                                    />
                                  </div>
                                  <div>
                                    <p className="font-medium">TOEFL</p>
                                    <p className="text-foreground-500">
                                      Overall: {courseData.toeflScore}
                                    </p>
                                  </div>
                                </div>
                              )}
                            </div>
                            {courseData.campus && (
                              <>
                                <h3 className="text-lg font-semibold mb-3">
                                  Campus Location
                                </h3>
                                <p className="text-foreground-600 mb-6">
                                  📍 {courseData.campus}
                                </p>
                              </>
                            )}
                          </>
                        )}

                        <h3 className="text-lg font-semibold mb-3">
                          Eligibility Requirements
                        </h3>
                        <p className="text-foreground-600 mb-6">
                          {courseData.eligibility}
                        </p>
                      </div>
                    </Tab>
                    <Tab key="curriculum" title="Curriculum">
                      <div className="p-6">
                        <h2 className="text-xl font-semibold mb-4">
                          Course Curriculum
                        </h2>
                        <ul className="space-y-4">
                          {courseData.curriculum.map((item, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center mt-1 flex-shrink-0">
                                <span className="text-primary text-xs font-medium">
                                  {index + 1}
                                </span>
                              </div>
                              <p className="text-foreground-600">{item}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Tab>
                    <Tab key="careers" title="Career Outcomes">
                      <div className="p-6">
                        <h2 className="text-xl font-semibold mb-4">
                          Career Outcomes
                        </h2>
                        <p className="text-foreground-600 mb-4">
                          Graduates of this program have pursued successful
                          careers in various sectors, including:
                        </p>
                        <ul className="space-y-2 mb-6">
                          {courseData.careerOutcomes.map((outcome, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center mt-1 flex-shrink-0">
                                <Icon
                                  icon="lucide:check"
                                  className="text-primary text-xs"
                                />
                              </div>
                              <p className="text-foreground-600">{outcome}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Tab>
                    <Tab key="scholarships" title="Scholarships">
                      <div className="p-6">
                        <h2 className="text-xl font-semibold mb-4">
                          Available Scholarships
                        </h2>
                        <p className="text-foreground-600 mb-4">
                          Students may be eligible for the following
                          scholarships and financial aid options:
                        </p>
                        <ul className="space-y-2">
                          {courseData.scholarships.map((scholarship, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center mt-1 flex-shrink-0">
                                <Icon
                                  icon="lucide:award"
                                  className="text-primary text-xs"
                                />
                              </div>
                              <p className="text-foreground-600">
                                {scholarship}
                              </p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Tab>
                  </Tabs>
                </CardBody>
              </Card>
            </div>

            <div>
              <Card className="border border-default-200 sticky top-24">
                <CardBody className="p-6">
                  <h3 className="text-xl font-semibold mb-4">
                    Apply for this Course
                  </h3>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-foreground-500">Tuition Fee:</span>
                      <span className="font-medium">{courseData.fee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground-500">Total Fee:</span>
                      <span className="font-medium">{courseData.totalFee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground-500">Duration:</span>
                      <span className="font-medium">{courseData.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground-500">Next Intake:</span>
                      <span className="font-medium">
                        {courseData.intake[0] || "N/A"}
                      </span>
                    </div>
                    <Divider />
                    <div className="flex justify-between">
                      <span className="text-foreground-500">
                        Application Deadline:
                      </span>
                      <span className="font-medium text-danger">
                        {courseData.applicationDeadline.split(",")[0]}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button
                      color="primary"
                      fullWidth
                      size="lg"
                      as={Link}
                      to="/contact"
                      startContent={<Icon icon="lucide:file-text" />}
                    >
                      Apply Now
                    </Button>
                    <Button
                      variant="flat"
                      color="primary"
                      fullWidth
                      as={Link}
                      to="/contact"
                      startContent={<Icon icon="lucide:calendar" />}
                    >
                      Book Consultation
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                Ready to Apply for {courseData.name}?
              </h2>
              <p className="text-white/90 mb-6">
                Our expert counselors are ready to guide you through every step
                of the application process. Schedule a free consultation today.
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
                  to={`/study-abroad/${countryId}/${universityId}`}
                  variant="bordered"
                  size="lg"
                  className="font-medium text-white border-white"
                >
                  Explore More Courses
                </Button>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <EnquiryForm
                title="Get Application Guidance"
                subtitle="Fill out this form and our education experts will get back to you within 24 hours."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
