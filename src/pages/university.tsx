import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  Button,
  Card,
  CardBody,
  Tabs,
  Tab,
  Breadcrumbs,
  BreadcrumbItem,
  Chip,
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { useAllCourses } from "../hooks/useAllCourses";
import { CourseCard } from "../components/course-card";
import { EnquiryForm } from "../components/enquiry-form";

interface UniversityPageParams {
  countryId: string;
  universityId: string;
}

export const UniversityPage: React.FC = () => {
  const { countryId, universityId } = useParams<UniversityPageParams>();
  const [selected, setSelected] = React.useState("all");

  // Mock data - in a real application, this would come from an API
  const universityData = React.useMemo(() => {
    const universities: Record<string, Record<string, any>> = {
      usa: {
        harvard: {
          name: "Harvard University",
          location: "Cambridge, Massachusetts, USA",
          imageId:
            "https://www.timeshighereducation.com/student/sites/default/files/harvard-university-campus.jpg",
          description:
            "Harvard University is a private Ivy League research university in Cambridge, Massachusetts. Founded in 1636, it is the oldest institution of higher learning in the United States and consistently ranks among the top universities in the world.",
          ranking: 1,
          established: 1636,
          type: "Private",
          campusSize: "Urban, 209 acres",
          studentPopulation: "~23,000",
          internationalStudents: "~5,000",
          accommodation:
            "On-campus housing available for undergraduates and some graduate students",
          facilities: [
            "Libraries",
            "Research Centers",
            "Sports Facilities",
            "Student Centers",
            "Medical Facilities",
          ],
          website: "harvard.edu",
        },
        stanford: {
          name: "Stanford University",
          location: "Stanford, California, USA",
          imageId:
            "https://www.timeshighereducation.com/student/sites/default/files/harvard-university-campus.jpg",
          description:
            "Stanford University is a private research university in Stanford, California. It is known for its academic strength, wealth, proximity to Silicon Valley, and ranking as one of the world's top universities.",
          ranking: 2,
          established: 1885,
          type: "Private",
          campusSize: "Suburban, 8,180 acres",
          studentPopulation: "~17,000",
          internationalStudents: "~4,000",
          accommodation:
            "On-campus housing available for undergraduates and some graduate students",
          facilities: [
            "Libraries",
            "Research Centers",
            "Sports Facilities",
            "Student Centers",
            "Medical Facilities",
          ],
          website: "stanford.edu",
        },
      },
      uk: {
        oxford: {
          name: "University of Oxford",
          location: "Oxford, England, UK",
          imageId:
            "https://cdn.businessday.ng/wp-content/uploads/2025/02/Here-are-top-10-universities-in-the-UK.png",
          description:
            "The University of Oxford is a collegiate research university in Oxford, England. It is the oldest university in the English-speaking world and the world's second-oldest university in continuous operation.",
          ranking: 2,
          established: 1096,
          type: "Public",
          campusSize: "Urban, multiple colleges",
          studentPopulation: "~24,000",
          internationalStudents: "~10,000",
          accommodation:
            "College-based accommodation for undergraduates and some graduate students",
          facilities: [
            "Libraries",
            "Research Centers",
            "Sports Facilities",
            "Student Centers",
            "Medical Facilities",
          ],
          website: "ox.ac.uk",
        },
      },
      canada: {
        toronto: {
          name: "University of Toronto",
          location: "Toronto, Ontario, Canada",
          imageId:
            "https://d3d0lqu00lnqvz.cloudfront.net/media/media/UofT_cmh2315fl.jpg",
          description:
            "The University of Toronto is a public research university in Toronto, Ontario, Canada. Founded by royal charter in 1827, it is the oldest university in the province of Ontario.",
          ranking: 18,
          established: 1827,
          type: "Public",
          campusSize: "Urban, multiple campuses",
          studentPopulation: "~93,000",
          internationalStudents: "~23,000",
          accommodation:
            "On-campus housing available with priority for first-year students",
          facilities: [
            "Libraries",
            "Research Centers",
            "Sports Facilities",
            "Student Centers",
            "Medical Facilities",
          ],
          website: "utoronto.ca",
        },
        ubc: {
          name: "University of British Columbia (UBC)",
          location: "Vancouver, British Columbia, Canada",
          imageId: "ubc1",
          description:
            "The University of British Columbia is a public research university with campuses in Vancouver and Kelowna, British Columbia. It is consistently ranked among the top 20 public universities in the world.",
          ranking: 34,
          established: 1908,
          type: "Public",
          campusSize: "Urban, 993 acres",
          studentPopulation: "~66,000",
          internationalStudents: "~17,000",
          accommodation:
            "On-campus housing available for undergraduate and graduate students",
          facilities: [
            "Libraries",
            "Research Centers",
            "Sports Facilities",
            "Student Centers",
            "Medical Facilities",
          ],
          website: "ubc.ca",
        },
        mcgill: {
          name: "McGill University",
          location: "Montreal, Quebec, Canada",
          imageId: "mcgill1",
          description:
            "McGill University is a public research university in Montreal, Quebec, Canada. Founded in 1821, it is one of Canada's oldest universities and consistently ranks among the top universities globally.",
          ranking: 31,
          established: 1821,
          type: "Public",
          campusSize: "Urban, 80 acres",
          studentPopulation: "~40,000",
          internationalStudents: "~12,000",
          accommodation:
            "On-campus housing available with priority for first-year students",
          facilities: [
            "Libraries",
            "Research Centers",
            "Sports Facilities",
            "Student Centers",
            "Medical Facilities",
          ],
          website: "mcgill.ca",
        },
        waterloo: {
          name: "University of Waterloo",
          location: "Waterloo, Ontario, Canada",
          imageId: "waterloo1",
          description:
            "The University of Waterloo is a public research university in Waterloo, Ontario, Canada. Known for its cooperative education programs and strong programs in engineering, mathematics, and computer science.",
          ranking: 166,
          established: 1957,
          type: "Public",
          campusSize: "Suburban, 1,000 acres",
          studentPopulation: "~42,000",
          internationalStudents: "~7,000",
          accommodation:
            "On-campus housing available for undergraduate and graduate students",
          facilities: [
            "Libraries",
            "Research Centers",
            "Sports Facilities",
            "Student Centers",
            "Co-op Services",
          ],
          website: "uwaterloo.ca",
        },
        york: {
          name: "York University - Schulich School of Business",
          location: "Toronto, Ontario, Canada",
          imageId: "york1",
          description:
            "York University is a public research university in Toronto, Ontario, Canada. The Schulich School of Business is one of Canada's leading business schools, known for its innovative programs and global perspective.",
          ranking: 481,
          established: 1959,
          type: "Public",
          campusSize: "Suburban, 650 acres",
          studentPopulation: "~53,000",
          internationalStudents: "~6,000",
          accommodation:
            "On-campus housing available for undergraduate and graduate students",
          facilities: [
            "Libraries",
            "Research Centers",
            "Sports Facilities",
            "Student Centers",
            "Business Labs",
          ],
          website: "yorku.ca",
        },
      },
      australia: {
        melbourne: {
          name: "University of Melbourne",
          location: "Melbourne, Victoria, Australia",
          imageId:
            "https://www.acspri.org.au/sites/acspri.org.au/files/uom-header.jpg",
          description:
            "The University of Melbourne is a public research university located in Melbourne, Australia. Founded in 1853, it is Australia's second oldest university and consistently ranks among the top universities globally.",
          ranking: 14,
          established: 1853,
          type: "Public",
          campusSize: "Urban, 358 acres",
          studentPopulation: "~51,000",
          internationalStudents: "~21,000",
          accommodation:
            "On-campus housing available for undergraduate and graduate students",
          facilities: [
            "Libraries",
            "Research Centers",
            "Sports Facilities",
            "Student Centers",
            "Medical Facilities",
          ],
          website: "unimelb.edu.au",
        },
        anu: {
          name: "Australian National University (ANU)",
          location: "Canberra, ACT, Australia",
          imageId: "anu1",
          description:
            "The Australian National University is a public research university located in Canberra, the capital of Australia. Established in 1946, it is consistently ranked as Australia's leading university.",
          ranking: 30,
          established: 1946,
          type: "Public",
          campusSize: "Urban, 358 acres",
          studentPopulation: "~25,000",
          internationalStudents: "~11,000",
          accommodation:
            "On-campus housing available for undergraduate and graduate students",
          facilities: [
            "Libraries",
            "Research Centers",
            "Sports Facilities",
            "Student Centers",
            "Observatory",
          ],
          website: "anu.edu.au",
        },
        sydney: {
          name: "University of Sydney",
          location: "Sydney, New South Wales, Australia",
          imageId: "sydney1",
          description:
            "The University of Sydney is a public research university in Sydney, Australia. Founded in 1850, it is Australia's first university and is regarded as one of the world's leading universities.",
          ranking: 41,
          established: 1850,
          type: "Public",
          campusSize: "Urban, 72 acres",
          studentPopulation: "~52,000",
          internationalStudents: "~23,000",
          accommodation:
            "On-campus housing available for undergraduate and graduate students",
          facilities: [
            "Libraries",
            "Research Centers",
            "Sports Facilities",
            "Student Centers",
            "Medical Facilities",
          ],
          website: "sydney.edu.au",
        },
        unsw: {
          name: "University of New South Wales (UNSW)",
          location: "Sydney, New South Wales, Australia",
          imageId: "unsw1",
          description:
            "The University of New South Wales is a public research university based in Sydney, Australia. Established in 1949, it is known for its strong programs in engineering, business, and science.",
          ranking: 45,
          established: 1949,
          type: "Public",
          campusSize: "Urban, 94 acres",
          studentPopulation: "~59,000",
          internationalStudents: "~21,000",
          accommodation:
            "On-campus housing available for undergraduate and graduate students",
          facilities: [
            "Libraries",
            "Research Centers",
            "Sports Facilities",
            "Student Centers",
            "Innovation Hub",
          ],
          website: "unsw.edu.au",
        },
        monash: {
          name: "Monash University",
          location: "Melbourne, Victoria, Australia",
          imageId: "monash1",
          description:
            "Monash University is a public research university based in Melbourne, Australia. Named after Sir John Monash, it was founded in 1958 and is a member of the Group of Eight coalition of Australia's leading research universities.",
          ranking: 57,
          established: 1958,
          type: "Public",
          campusSize: "Multiple campuses, 1,100 acres total",
          studentPopulation: "~80,000",
          internationalStudents: "~27,000",
          accommodation: "On-campus housing available across multiple campuses",
          facilities: [
            "Libraries",
            "Research Centers",
            "Sports Facilities",
            "Student Centers",
            "Medical Facilities",
          ],
          website: "monash.edu",
        },
      },
      "new-zealand": {
        "toi-ohomai": {
          name: "Toi Ohomai Institute of Technology",
          location: "Rotorua, Tauranga, New Zealand",
          imageId:
            "https://www.toiohomai.ac.nz/sites/default/files/2017-10/location-campus-mokoia-thumbnail.jpg",
          description:
            "Toi Ohomai Institute of Technology is a leading tertiary education provider in New Zealand, offering a wide range of programs from certificates to master's degrees. Known for its practical, hands-on approach to learning and strong industry connections.",
          ranking: 150,
          established: 2016,
          type: "Public",
          campusSize: "Multiple campuses across Bay of Plenty",
          studentPopulation: "~14,000",
          internationalStudents: "~1,200",
          accommodation: "On-campus accommodation available at select campuses",
          facilities: [
            "Modern Libraries",
            "Industry-Standard Labs",
            "Sports Facilities",
            "Student Support Centers",
            "Research Centers",
          ],
          website: "toiohomai.ac.nz",
        },
      },
      germany: {
        bsbi: {
          name: "Berlin School of Business and Innovation (BSBI)",
          location: "Berlin, Hamburg, Germany",
          imageId:
            "https://studynet-group.com/uploads/event/cover/27/BSBI-Berlin-Campus-LIGHT.jpg",
          description:
            "Berlin School of Business and Innovation (BSBI) is a leading private business school offering innovative programs in partnership with renowned UK universities. Known for its practical approach to business education and strong industry connections.",
          ranking: 150,
          established: 2014,
          type: "Private",
          campusSize: "Urban campuses in Berlin and Hamburg",
          studentPopulation: "~2,500",
          internationalStudents: "~2,000",
          accommodation: "Student accommodation assistance provided",
          facilities: [
            "Modern Classrooms",
            "Business Labs",
            "Library",
            "Student Lounge",
            "Career Services",
          ],
          website: "berlinsbi.com",
        },
        "srh-berlin": {
          name: "SRH Berlin University of Applied Sciences",
          location: "Berlin, Hamburg, Dresden, Germany",
          imageId:
            "https://api.iapply.org/uni_gallery/f8d06b46-35e9-40cf-b70b-84d52aa8cc57.jpeg",
          description:
            "SRH Berlin University of Applied Sciences is a state-recognized private university offering innovative programs in business, technology, and design. Known for its small class sizes, international focus, and strong industry partnerships.",
          ranking: 120,
          established: 2002,
          type: "Private",
          campusSize: "Multiple urban campuses",
          studentPopulation: "~3,500",
          internationalStudents: "~1,800",
          accommodation: "Student housing available near campuses",
          facilities: [
            "Modern Labs",
            "Design Studios",
            "Library",
            "Sports Facilities",
            "Career Center",
          ],
          website: "srh-berlin.de",
        },
        ue: {
          name: "University of Europe for Applied Sciences",
          location: "Berlin, Hamburg, Iserlohn, Germany",
          imageId:
            "https://images.shiksha.com/mediadata/images/1622816256php9crSDH_g.png",
          description:
            "University of Europe for Applied Sciences is a private university focusing on business, sports, media, and design. Known for its international orientation, practical approach, and strong connections to industry.",
          ranking: 180,
          established: 2000,
          type: "Private",
          campusSize: "Multiple campuses across Germany",
          studentPopulation: "~4,000",
          internationalStudents: "~2,200",
          accommodation: "Student accommodation support available",
          facilities: [
            "Modern Facilities",
            "Sports Centers",
            "Media Labs",
            "Design Studios",
            "Career Services",
          ],
          website: "ue-germany.com",
        },
      },
      ireland: {
        trinity: {
          name: "Trinity College Dublin",
          location: "Dublin, Ireland",
          imageId:
            "https://student-cms.prd.timeshighereducation.com/sites/default/files/styles/default/public/national-university-of-ireland-galway-aula-maxima-quadrangle.jpg?itok=cPl5yn_o",
          description:
            "Trinity College Dublin is Ireland's oldest university, founded in 1592. It is consistently ranked as Ireland's leading university and is internationally recognized for its academic excellence and historic campus in the heart of Dublin.",
          ranking: 101,
          established: 1592,
          type: "Public",
          campusSize: "Urban, 47 acres",
          studentPopulation: "~18,000",
          internationalStudents: "~3,000",
          accommodation:
            "On-campus accommodation available for undergraduate and graduate students",
          facilities: [
            "Historic Library",
            "Research Centers",
            "Sports Facilities",
            "Student Centers",
            "Science Gallery",
          ],
          website: "tcd.ie",
        },
      },
      france: {
        neoma: {
          name: "NEOMA Business School",
          location: "Reims, France",
          imageId:
            "https://www.lingoda.com/blog/wp-content/uploads/2023/03/best-universities-in-france-e1680251654183.jpg",
          description:
            "NEOMA Business School is one of France's leading business schools, formed by the merger of Reims Management School and Rouen Business School. It is triple-accredited (AACSB, EQUIS, AMBA) and known for its innovative programs and international outlook.",
          ranking: 150,
          established: 2013,
          type: "Private",
          campusSize: "Multiple campuses in Reims, Rouen, and Paris",
          studentPopulation: "~9,500",
          internationalStudents: "~3,000",
          accommodation:
            "Student housing assistance provided near all campuses",
          facilities: [
            "Modern Classrooms",
            "Business Labs",
            "Library",
            "Innovation Hub",
            "Career Services",
          ],
          website: "neoma-bs.fr",
        },
      },
    };

    return (
      universities[countryId]?.[universityId] || {
        name: "Unknown University",
        location: "Unknown Location",
        imageId: "default",
        description: "Information not available",
        ranking: "N/A",
        established: "N/A",
        type: "N/A",
        campusSize: "N/A",
        studentPopulation: "N/A",
        internationalStudents: "N/A",
        accommodation: "N/A",
        facilities: [],
        website: "N/A",
      }
    );
  }, [countryId, universityId]);

  const { getCoursesByUniversity, loading: coursesLoading } = useAllCourses();

  const courses = React.useMemo(() => {
    // Get courses by university using the unified system
    if (countryId && universityId) {
      const universityMap: Record<string, Record<string, string>> = {
        "new-zealand": { "toi-ohomai": "Toi Ohomai Institute of Technology" },
        germany: {
          bsbi: "Berlin School of Business and Innovation",
          "srh-berlin": "SRH Berlin University",
          ue: "University of Europe",
        },
        usa: {
          harvard: "Harvard University",
          stanford: "Stanford University",
          mit: "Massachusetts Institute of Technology",
          berkeley: "University of California, Berkeley",
          nyu: "New York University",
        },
        uk: {
          oxford: "University of Oxford",
          cambridge: "University of Cambridge",
          imperial: "Imperial College London",
          lse: "London School of Economics",
          ucl: "University College London",
        },
        canada: {
          toronto: "University of Toronto",
          ubc: "University of British Columbia (UBC)",
          mcgill: "McGill University",
          waterloo: "University of Waterloo",
          york: "York University - Schulich School of Business",
        },
        australia: {
          melbourne: "University of Melbourne",
          anu: "Australian National University (ANU)",
          sydney: "University of Sydney",
          unsw: "University of New South Wales (UNSW)",
          monash: "Monash University",
        },
        ireland: {
          trinity: "Trinity College Dublin",
        },
        france: {
          neoma: "NEOMA Business School",
        },
      };

      const universityName = universityMap[countryId]?.[universityId];
      if (universityName) {
        return getCoursesByUniversity(countryId, universityName);
      }
    }

    return [];
  }, [countryId, universityId, getCoursesByUniversity]);

  const filteredCourses = React.useMemo(() => {
    if (selected === "all") return courses;

    // For New Zealand courses, all are Master's level
    if (countryId === "new-zealand") {
      if (selected === "postgraduate") return courses;
      if (selected === "undergraduate" || selected === "doctorate") return [];
      return courses;
    }

    // For German courses, all are Postgraduate level
    if (countryId === "germany") {
      if (selected === "postgraduate") return courses;
      if (selected === "undergraduate" || selected === "doctorate") return [];
      return courses;
    }

    if (selected === "undergraduate") {
      return courses.filter((course) => course.level === "Undergraduate");
    }

    if (selected === "postgraduate") {
      return courses.filter((course) => course.level === "Postgraduate");
    }

    if (selected === "doctorate") {
      return courses.filter((course) => course.level === "Doctorate");
    }

    return courses;
  }, [selected, courses, countryId]);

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
            <BreadcrumbItem>{universityData.name}</BreadcrumbItem>
          </Breadcrumbs>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-4">
                {universityData.ranking !== "N/A" && (
                  <Chip
                    color="primary"
                    variant="flat"
                    startContent={
                      <Icon icon="lucide:award" className="text-xs" />
                    }
                  >
                    Rank #{universityData.ranking}
                  </Chip>
                )}
                <Chip variant="flat">{universityData.type}</Chip>
                <Chip variant="flat">Est. {universityData.established}</Chip>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                {universityData.name}
              </h1>

              <div className="flex items-center gap-2 text-foreground-500 mb-6">
                <Icon icon="lucide:map-pin" />
                <span>{universityData.location}</span>
              </div>

              <p className="text-foreground-600 mb-8">
                {universityData.description}
              </p>

              <div className="flex flex-wrap gap-4">
                <Button
                  color="primary"
                  endContent={<Icon icon="lucide:arrow-right" />}
                  as={Link}
                  to="#courses"
                >
                  Explore Courses
                </Button>
                <Button
                  variant="flat"
                  color="primary"
                  as={Link}
                  to="/contact"
                  startContent={<Icon icon="lucide:calendar" />}
                >
                  Free Consultation
                </Button>
                <Button
                  variant="light"
                  as="a"
                  href={`https://${universityData.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  startContent={<Icon icon="lucide:external-link" />}
                >
                  Visit Website
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="relative"
            >
              <div className="relative z-10 rounded-lg overflow-hidden shadow-xl">
                <img
                  src={`${universityData.imageId}`}
                  alt={universityData.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary-100 rounded-full z-0"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary-100 rounded-full z-0"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* University Information Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">University Information</h2>
            <p className="text-foreground-500 max-w-2xl mx-auto">
              Key details about {universityData.name}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Student Population",
                value: universityData.studentPopulation,
                icon: "lucide:users",
              },
              {
                title: "International Students",
                value: universityData.internationalStudents,
                icon: "lucide:globe",
              },
              {
                title: "Campus Size",
                value: universityData.campusSize,
                icon: "lucide:map",
              },
              {
                title: "Accommodation",
                value: universityData.accommodation,
                icon: "lucide:home",
              },
              {
                title: "Facilities",
                value: universityData.facilities.join(", "),
                icon: "lucide:building",
              },
              {
                title: "Website",
                value: universityData.website,
                icon: "lucide:link",
                isLink: true,
              },
            ].map((info, index) => (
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
                      <Icon icon={info.icon} className="text-primary text-xl" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{info.title}</h3>
                    {info.isLink ? (
                      <a
                        href={`https://${info.value}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-foreground-500">{info.value}</p>
                    )}
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-16 bg-default-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                Courses at {universityData.name}
              </h2>
              <p className="text-foreground-500">Explore available programs</p>
            </div>
            <Tabs
              selectedKey={selected}
              onSelectionChange={setSelected}
              variant="light"
              color="primary"
              radius="full"
              className="mt-4 md:mt-0"
            >
              <Tab key="all" title="All" />
              <Tab key="undergraduate" title="Undergraduate" />
              <Tab key="postgraduate" title="Postgraduate" />
              <Tab key="doctorate" title="Doctorate" />
            </Tabs>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) =>
              // Handle New Zealand course structure
              course.serialNo ? (
                <CourseCard
                  key={course.serialNo}
                  {...course}
                  countryId={countryId}
                  universityId={universityId}
                />
              ) : (
                // Handle legacy course structure
                <CourseCard
                  key={course.id}
                  serialNo={course.id}
                  university={course.university}
                  programName={course.name}
                  campus={course.university}
                  duration={course.duration}
                  openIntakes={course.intake?.join(", ") || ""}
                  intakeYear="2025"
                  entryRequirements=""
                  ieltsScore={6.5}
                  ieltsNoBandLessThan={6}
                  pteScore={58}
                  pteNoBandLessThan={50}
                  yearlyTuitionFees={course.fee}
                  countryId={course.countryId}
                  universityId={course.universityId}
                />
              )
            )}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <p className="text-foreground-500">
                No courses found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                Ready to Apply to {universityData.name}?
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
                  to="#courses"
                  variant="bordered"
                  size="lg"
                  className="font-medium text-white border-white"
                >
                  Explore Courses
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
