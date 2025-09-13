import { useState, useEffect } from "react";
import { Course } from "../types/course";

interface CoursesByCountry {
  [countryCode: string]: Course[];
}

export const useAllCourses = () => {
  const [coursesByCountry, setCoursesByCountry] = useState<CoursesByCountry>(
    {}
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadAllCourses = async () => {
      try {
        // Load courses from all countries
        const [
          nzData,
          germanData,
          usaData,
          ukData,
          canadaData,
          australiaData,
          irelandData,
          franceData,
        ] = await Promise.all([
          import("../data/new-zealand-courses.json"),
          import("../data/german-courses.json"),
          import("../data/usa-courses.json"),
          import("../data/uk-courses.json"),
          import("../data/canada-courses.json"),
          import("../data/australia-courses.json"),
          import("../data/ireland-courses.json"),
          import("../data/france-courses.json"),
        ]);

        const allCourses: CoursesByCountry = {
          "new-zealand": nzData.default.map((course: any) => ({
            ...course,
            country: "New Zealand",
            studyLevel: course.studyLevel || "Postgraduate",
          })),
          germany: germanData.default.map((course: any) => ({
            ...course,
            country: "Germany",
          })),
          usa: usaData.default.map((course: any) => ({
            ...course,
            country: "United States",
          })),
          uk: ukData.default.map((course: any) => ({
            ...course,
            country: "United Kingdom",
          })),
          canada: canadaData.default.map((course: any) => ({
            ...course,
            country: "Canada",
          })),
          australia: australiaData.default.map((course: any) => ({
            ...course,
            country: "Australia",
          })),
          ireland: irelandData.default.map((course: any) => ({
            ...course,
            country: "Ireland",
          })),
          france: franceData.default.map((course: any) => ({
            ...course,
            country: "France",
          })),
        };

        setCoursesByCountry(allCourses);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    loadAllCourses();
  }, []);

  // Helper functions
  const getCoursesByCountry = (countryCode: string): Course[] => {
    return coursesByCountry[countryCode] || [];
  };

  const getCoursesByUniversity = (
    countryCode: string,
    universityName: string
  ): Course[] => {
    const countryCourses = getCoursesByCountry(countryCode);
    return countryCourses.filter((course) =>
      course.university.toLowerCase().includes(universityName.toLowerCase())
    );
  };

  const getAllCourses = (): Course[] => {
    return Object.values(coursesByCountry).flat();
  };

  const getCountries = (): string[] => {
    return Object.keys(coursesByCountry);
  };

  const getCourseById = (
    countryCode: string,
    courseId: string
  ): Course | undefined => {
    const countryCourses = getCoursesByCountry(countryCode);
    return countryCourses.find(
      (course) => course.serialNo.toString() === courseId
    );
  };

  return {
    coursesByCountry,
    loading,
    error,
    getCoursesByCountry,
    getCoursesByUniversity,
    getAllCourses,
    getCountries,
    getCourseById,
  };
};
