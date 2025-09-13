import React from "react";
import { Link } from "react-router-dom";
import {
  Button,
  Card,
  CardBody,
  Tabs,
  Tab,
  Input,
  Select,
  SelectItem,
  Chip,
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { CourseCard } from "../components/course-card";
import { useAllCourses } from "../hooks/useAllCourses";

export const AllCoursesPage: React.FC = () => {
  const {
    coursesByCountry,
    loading,
    error,
    getCoursesByCountry,
    getAllCourses,
    getCountries,
  } = useAllCourses();

  const [selectedCountry, setSelectedCountry] = React.useState("all");
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedLevel, setSelectedLevel] = React.useState("all");

  const countries = getCountries();
  const allCourses = getAllCourses();

  const filteredCourses = React.useMemo(() => {
    let courses =
      selectedCountry === "all"
        ? allCourses
        : getCoursesByCountry(selectedCountry);

    if (searchTerm) {
      courses = courses.filter(
        (course) =>
          course.programName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          course.university.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedLevel !== "all") {
      courses = courses.filter(
        (course) =>
          course.studyLevel?.toLowerCase() === selectedLevel.toLowerCase()
      );
    }

    return courses;
  }, [
    selectedCountry,
    searchTerm,
    selectedLevel,
    allCourses,
    getCoursesByCountry,
  ]);

  const getUniversityId = (course: any, countryCode: string) => {
    if (countryCode === "new-zealand") return "toi-ohomai";
    if (countryCode === "germany") {
      if (course.university.includes("Berlin School")) return "bsbi";
      if (course.university.includes("SRH Berlin")) return "srh-berlin";
      return "ue";
    }
    if (countryCode === "usa") {
      if (course.university.includes("Harvard")) return "harvard";
      if (course.university.includes("Stanford")) return "stanford";
      if (course.university.includes("MIT")) return "mit";
      if (course.university.includes("Berkeley")) return "berkeley";
      return "nyu";
    }
    if (countryCode === "uk") {
      if (course.university.includes("Oxford")) return "oxford";
      if (course.university.includes("Cambridge")) return "cambridge";
      if (course.university.includes("Imperial")) return "imperial";
      if (course.university.includes("LSE")) return "lse";
      return "ucl";
    }
    if (countryCode === "canada") {
      if (course.university.includes("Toronto")) return "toronto";
      if (course.university.includes("UBC")) return "ubc";
      if (course.university.includes("McGill")) return "mcgill";
      if (course.university.includes("Waterloo")) return "waterloo";
      return "york";
    }
    if (countryCode === "australia") {
      if (course.university.includes("Melbourne")) return "melbourne";
      if (course.university.includes("ANU")) return "anu";
      if (course.university.includes("Sydney")) return "sydney";
      if (course.university.includes("UNSW")) return "unsw";
      return "monash";
    }
    return "unknown";
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-16">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading courses from all countries...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-danger text-lg">Error loading courses: {error}</p>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary-50 to-white py-12 md:py-16">
        <div className="absolute inset-0 hero-pattern opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Study Abroad{" "}
              <span className="text-gradient-primary">Programs</span>
            </h1>
            <p className="text-xl text-foreground-600 mb-8 max-w-3xl mx-auto">
              Explore {allCourses.length} programs across {countries.length}{" "}
              countries. Find your perfect match from top universities
              worldwide.
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
            {countries.map((country) => {
              const countryName =
                {
                  "new-zealand": "New Zealand",
                  germany: "Germany",
                  usa: "USA",
                  uk: "UK",
                  canada: "Canada",
                  australia: "Australia",
                }[country] || country;

              return (
                <Card key={country} className="border border-default-200">
                  <CardBody className="text-center p-4">
                    <h3 className="text-lg font-bold">
                      {getCoursesByCountry(country).length}
                    </h3>
                    <p className="text-sm text-foreground-500">{countryName}</p>
                  </CardBody>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-default-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Input
              placeholder="Search programs or universities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              startContent={<Icon icon="lucide:search" />}
              clearable
              onClear={() => setSearchTerm("")}
            />

            <Select
              placeholder="Select Country"
              selectedKeys={[selectedCountry]}
              onSelectionChange={(keys) =>
                setSelectedCountry(Array.from(keys)[0] as string)
              }
            >
              <SelectItem key="all">All Countries</SelectItem>
              <SelectItem key="new-zealand">New Zealand</SelectItem>
              <SelectItem key="germany">Germany</SelectItem>
              <SelectItem key="usa">United States</SelectItem>
              <SelectItem key="uk">United Kingdom</SelectItem>
              <SelectItem key="canada">Canada</SelectItem>
              <SelectItem key="australia">Australia</SelectItem>
            </Select>

            <Select
              placeholder="Study Level"
              selectedKeys={[selectedLevel]}
              onSelectionChange={(keys) =>
                setSelectedLevel(Array.from(keys)[0] as string)
              }
            >
              <SelectItem key="all">All Levels</SelectItem>
              <SelectItem key="postgraduate">Postgraduate</SelectItem>
              <SelectItem key="undergraduate">Undergraduate</SelectItem>
              <SelectItem key="doctorate">Doctorate</SelectItem>
            </Select>

            <div className="flex items-center">
              <Chip color="primary" variant="flat">
                {filteredCourses.length} Programs Found
              </Chip>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {filteredCourses.length === 0 ? (
            <div className="text-center py-12">
              <Icon
                icon="lucide:search-x"
                className="text-6xl text-foreground-300 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">No courses found</h3>
              <p className="text-foreground-500">
                Try adjusting your search criteria
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => {
                const countryCode =
                  Object.keys(coursesByCountry).find((key) =>
                    coursesByCountry[key].some(
                      (c) =>
                        c.serialNo === course.serialNo &&
                        c.university === course.university
                    )
                  ) || "unknown";

                return (
                  <CourseCard
                    key={`${course.serialNo}-${course.university}-${countryCode}`}
                    {...course}
                    countryId={countryCode}
                    universityId={getUniversityId(course, countryCode)}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Get personalized guidance from our education experts. We'll help you
            choose the right program and guide you through the application
            process.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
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
              to="/study-abroad"
              variant="bordered"
              size="lg"
              className="font-medium text-white border-white"
            >
              Explore Countries
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};
