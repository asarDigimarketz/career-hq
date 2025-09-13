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
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { UniversityCard } from "../components/university-card";
import { EnquiryForm } from "../components/enquiry-form";

interface CountryPageParams {
  countryId: string;
}

export const CountryPage: React.FC = () => {
  const { countryId: rawCountryId } = useParams<CountryPageParams>();
  const [selected, setSelected] = React.useState("all");

  // Map of normalized country names to two-letter codes
  const countryNameToCode: Record<string, string> = {
    us: "us",
    usa: "us",
    unitedstates: "us",
    gb: "gb",
    uk: "gb",
    unitedkingdom: "gb",
    ca: "ca",
    canada: "ca",
    au: "au",
    australia: "au",
    de: "de",
    germany: "de",
    nz: "nz",
    newzealand: "nz",
    ie: "ie",
    ireland: "ie",
    fr: "fr",
    france: "fr",
  };

  // Normalize the incoming countryId
  const normalizedCountryId = React.useMemo(() => {
    if (!rawCountryId) return "";
    const key = rawCountryId.toLowerCase().replace(/\s|_/g, "");
    return countryNameToCode[key] || key;
  }, [rawCountryId]);

  // Mock data - in a real application, this would come from an API
  const countryData = React.useMemo(() => {
    const countries: Record<string, any> = {
      us: {
        name: "United States",
        imageId:
          "https://www.timeshighereducation.com/student/sites/default/files/harvard-university-campus.jpg",
        description:
          "The United States is home to some of the worlds most prestigious universities, offering a wide range of programs and unparalleled research opportunities. With its diverse culture, innovative spirit, and global connections, the US provides an enriching educational experience for international students.",
        universities: 120,
        courses: 1500,
        avgTuition: "$20,000 - $50,000 per year",
        costOfLiving: "$10,000 - $25,000 per year",
        workRights:
          "Up to 20 hours per week during term, full-time during breaks",
        visaInfo:
          "F-1 Student Visa required, allows for Optional Practical Training (OPT) after completion",
        scholarships:
          "Fulbright Program, Hubert Humphrey Fellowship, University-specific scholarships",
        intakes: "Fall (August/September), Spring (January/February)",
      },
      gb: {
        name: "United Kingdom",
        imageId:
          "https://cdn.businessday.ng/wp-content/uploads/2025/02/Here-are-top-10-universities-in-the-UK.png",
        description:
          "The United Kingdom offers world-class education with its prestigious universities known for their academic excellence and research contributions. With shorter program durations and a multicultural environment, the UK provides a unique educational experience in the heart of Europe.",
        universities: 85,
        courses: 1200,
        avgTuition: "£10,000 - £38,000 per year",
        costOfLiving: "£9,000 - £15,000 per year",
        workRights:
          "Up to 20 hours per week during term, full-time during breaks",
        visaInfo:
          "Tier 4 Student Visa required, Graduate Route allows 2-year post-study work",
        scholarships:
          "Chevening Scholarships, Commonwealth Scholarships, GREAT Scholarships",
        intakes: "Fall (September/October), Spring (January/February)",
      },
      ca: {
        name: "Canada",
        imageId:
          "https://tgsabroad.com/wp-content/uploads/2024/07/universities-in-canada.jpg",
        description:
          "Canada is renowned for its high-quality education, diverse and inclusive society, and post-graduation work opportunities. With its safe environment, affordable tuition compared to other English-speaking countries, and pathway to permanent residency, Canada is an increasingly popular destination for international students.",
        universities: 5,
        courses: 5,
        avgTuition: "CAD 20,000 - CAD 30,000 per year",
        costOfLiving: "CAD 10,000 - CAD 15,000 per year",
        workRights:
          "Up to 20 hours per week during term, full-time during breaks",
        visaInfo:
          "Study Permit required, Post-Graduation Work Permit allows work for up to 3 years",
        scholarships:
          "Vanier Canada Graduate Scholarships, Trudeau Foundation Scholarships, University-specific scholarships",
        intakes: "Fall (September), Winter (January), Summer (May)",
      },
      au: {
        name: "Australia",
        imageId:
          "https://studyadelaide.com/storage/app/media/institutions/equals-international/equals-header-1300x460.jpg",
        description:
          "Australia offers a world-class education system with innovative teaching methods and strong research capabilities. With its relaxed lifestyle, multicultural society, and post-study work opportunities, Australia provides an ideal environment for international students to learn and grow.",
        universities: 5,
        courses: 5,
        avgTuition: "AUD 20,000 - AUD 45,000 per year",
        costOfLiving: "AUD 15,000 - AUD 25,000 per year",
        workRights:
          "Up to 40 hours per fortnight during term, full-time during breaks",
        visaInfo:
          "Student Visa (Subclass 500) required, Post-Study Work Visa available for 2-4 years",
        scholarships:
          "Australia Awards, Endeavour Scholarships, University-specific scholarships",
        intakes: "Semester 1 (February/March), Semester 2 (July/August)",
      },
      de: {
        name: "Germany",
        imageId:
          "https://images.shiksha.com/mediadata/images/1534925114phpHWONUz_g.jpg",
        description:
          "Germany is known for its tuition-free or low-cost education at public universities, strong emphasis on research and innovation, and high-quality living standards. With its central location in Europe and growing number of English-taught programs, Germany is an attractive destination for international students.",
        universities: 38,
        courses: 650,
        avgTuition:
          "Free to €10,000 per year (most public universities are tuition-free)",
        costOfLiving: "€8,000 - €12,000 per year",
        workRights: "Up to 120 full days or 240 half days per year",
        visaInfo:
          "Student Visa required, 18-month post-study work permit available",
        scholarships:
          "DAAD Scholarships, Erasmus+ Program, Deutschland Stipendium",
        intakes: "Winter Semester (October), Summer Semester (April)",
      },
      nz: {
        name: "New Zealand",
        imageId:
          "https://www.studywithnewzealand.govt.nz/_next/image?url=https%3A%2F%2Fdownloads.ctfassets.net%2Fd5o6yop857fx%2F20Wr8IlHluonjPt91f0MdF%2F6bea36eb3b608d1a8e1ce617ff08089b%2FSite_hero__27__1-Enhanced-SR_1__1_dddd.png%3Fw%3D2560%26h%3D1440&w=828&q=75",
        description:
          "New Zealand is known for its high-quality education system, friendly and safe environment, and stunning natural landscapes. With its focus on research and innovation, New Zealand offers international students a unique opportunity to gain a world-class education while experiencing a vibrant and diverse culture.",
        universities: 8,
        courses: 13,
        avgTuition: "NZD 26,000 - NZD 28,000 per year",
        costOfLiving: "NZD 15,000 - NZD 20,000 per year",
        workRights:
          "Up to 20 hours per week during term, full-time during breaks",
        visaInfo:
          "Student Visa required, Post-study work visa available for 1-3 years",
        scholarships:
          "New Zealand International Scholarships, University-specific scholarships",
        intakes: "Semester 1 (February), Semester 2 (July)",
      },
      ie: {
        name: "Ireland",
        imageId:
          "https://student-cms.prd.timeshighereducation.com/sites/default/files/styles/default/public/national-university-of-ireland-galway-aula-maxima-quadrangle.jpg?itok=cPl5yn_o",
        description:
          "Ireland offers world-class education with its prestigious universities and institutes of technology. Known for its friendly culture, English-speaking environment, and strong connections to Europe and the US, Ireland provides excellent opportunities for international students in a vibrant and welcoming setting.",
        universities: 35,
        courses: 500,
        avgTuition: "€10,000 - €25,000 per year",
        costOfLiving: "€9,000 - €15,000 per year",
        workRights:
          "Up to 20 hours per week during term, full-time during breaks",
        visaInfo:
          "Student Visa required, Third Level Graduate Scheme allows 1-2 years post-study work",
        scholarships:
          "Irish Government Scholarships, University-specific scholarships, EU funding programs",
        intakes: "Semester 1 (September), Semester 2 (January)",
      },
      fr: {
        name: "France",
        imageId:
          "https://www.lingoda.com/blog/wp-content/uploads/2023/03/best-universities-in-france-e1680251654183.jpg",
        description:
          "France is renowned for its high-quality education system, rich cultural heritage, and affordable tuition fees at public universities. With its central location in Europe, diverse academic programs, and growing number of English-taught courses, France offers international students an exceptional educational experience.",
        universities: 55,
        courses: 800,
        avgTuition: "€170 - €39,000 per year (varies by institution type)",
        costOfLiving: "€9,000 - €15,000 per year",
        workRights: "Up to 20 hours per week during term",
        visaInfo:
          "Student Visa required, APS (Autorisation Provisoire de Séjour) allows job search for 12 months after graduation",
        scholarships:
          "Eiffel Excellence Scholarship, French Government Scholarships, Erasmus+ Program",
        intakes: "Fall (September), Spring (January/February)",
      },
    };

    return (
      countries[normalizedCountryId] || {
        name: "Unknown Country",
        imageId: "default",
        description: "Information not available",
        universities: 0,
        courses: 0,
        avgTuition: "Not available",
        costOfLiving: "Not available",
        workRights: "Not available",
        visaInfo: "Not available",
        scholarships: "Not available",
        intakes: "Not available",
      }
    );
  }, [normalizedCountryId]);

  const universities = React.useMemo(() => {
    const universityData: Record<string, any[]> = {
      us: [
        {
          id: "harvard",
          name: "Harvard University",
          location: "Cambridge, Massachusetts",
          imageId:
            "https://www.timeshighereducation.com/student/sites/default/files/harvard-university-campus.jpg",
          countryId: "usa",
          ranking: 1,
          courses: 120,
          tags: ["Ivy League", "Research"],
        },
      ],
      gb: [
        {
          id: "oxford",
          name: "University of Oxford",
          location: "Oxford, England",
          imageId:
            "https://cdn.businessday.ng/wp-content/uploads/2025/02/Here-are-top-10-universities-in-the-UK.png",
          countryId: "uk",
          ranking: 2,
          courses: 95,
          tags: ["Russell Group", "Historic"],
        },
        // {
        //   id: "cambridge",
        //   name: "University of Cambridge",
        //   location: "Cambridge, England",
        //   imageId: "cambridge1",
        //   countryId: "uk",
        //   ranking: 3,
        //   courses: 92,
        //   tags: ["Russell Group", "Historic"],
        // },
        // {
        //   id: "imperial",
        //   name: "Imperial College London",
        //   location: "London, England",
        //   imageId: "imperial1",
        //   countryId: "uk",
        //   ranking: 8,
        //   courses: 85,
        //   tags: ["Russell Group", "STEM"],
        // },
        // {
        //   id: "ucl",
        //   name: "University College London",
        //   location: "London, England",
        //   imageId: "ucl1",
        //   countryId: "uk",
        //   ranking: 10,
        //   courses: 82,
        //   tags: ["Russell Group", "Research"],
        // },
        // {
        //   id: "edinburgh",
        //   name: "University of Edinburgh",
        //   location: "Edinburgh, Scotland",
        //   imageId: "edinburgh1",
        //   countryId: "uk",
        //   ranking: 15,
        //   courses: 78,
        //   tags: ["Russell Group", "Historic"],
        // },
        // {
        //   id: "manchester",
        //   name: "University of Manchester",
        //   location: "Manchester, England",
        //   imageId: "manchester1",
        //   countryId: "uk",
        //   ranking: 27,
        //   courses: 75,
        //   tags: ["Russell Group", "Research"],
        // },
      ],
      ca: [
        {
          id: "toronto",
          name: "University of Toronto",
          location: "Toronto, Ontario",
          imageId:
            "https://d3d0lqu00lnqvz.cloudfront.net/media/media/UofT_cmh2315fl.jpg",
          countryId: "canada",
          ranking: 18,
          courses: 1,
          tags: ["Research", "Business"],
        },
      ],
      au: [
        {
          id: "melbourne",
          name: "University of Melbourne",
          location: "Melbourne, Victoria",
          imageId:
            "https://www.acspri.org.au/sites/acspri.org.au/files/uom-header.jpg",
          countryId: "australia",
          ranking: 14,
          courses: 1,
          tags: ["Group of Eight", "Business"],
        },
      ],
      de: [
        {
          id: "bsbi",
          name: "Berlin School of Business and Innovation (BSBI)",
          location: "Berlin, Hamburg",
          imageId:
            "https://studynet-group.com/uploads/event/cover/27/BSBI-Berlin-Campus-LIGHT.jpg",
          countryId: "germany",
          ranking: 150,
          courses: 22,
          tags: ["Business", "Innovation", "APS Waiver"],
        },
        {
          id: "srh-berlin",
          name: "SRH Berlin University of Applied Sciences",
          location: "Berlin, Hamburg, Dresden",
          imageId:
            "https://api.iapply.org/uni_gallery/f8d06b46-35e9-40cf-b70b-84d52aa8cc57.jpeg",
          countryId: "germany",
          ranking: 120,
          courses: 45,
          tags: ["Applied Sciences", "Engineering", "Management"],
        },
        {
          id: "ue",
          name: "University of Europe for Applied Sciences",
          location: "Berlin, Hamburg, Iserlohn",
          imageId:
            "https://images.shiksha.com/mediadata/images/1622816256php9crSDH_g.png",
          countryId: "germany",
          ranking: 180,
          courses: 85,
          tags: ["Applied Sciences", "Design", "Business"],
        },
      ],

      nz: [
        {
          id: "toi-ohomai",
          name: "Toi Ohomai Institute of Technology",
          location: "Rotorua, Tauranga",
          imageId:
            "https://www.toiohomai.ac.nz/sites/default/files/2017-10/location-campus-mokoia-thumbnail.jpg",
          countryId: "new-zealand",
          ranking: 150,
          courses: 13,
          tags: ["Applied Sciences", "Technology", "Management"],
        },
      ],

      ie: [
        {
          id: "trinity",
          name: "Trinity College Dublin",
          location: "Dublin, Ireland",
          imageId:
            "https://student-cms.prd.timeshighereducation.com/sites/default/files/styles/default/public/national-university-of-ireland-galway-aula-maxima-quadrangle.jpg?itok=cPl5yn_o",
          countryId: "ireland",
          ranking: 101,
          courses: 1,
          tags: ["Historic", "Research", "Prestigious"],
        },
      ],

      fr: [
        {
          id: "neoma",
          name: "NEOMA Business School",
          location: "Reims, France",
          imageId:
            "https://www.lingoda.com/blog/wp-content/uploads/2023/03/best-universities-in-france-e1680251654183.jpg",
          countryId: "france",
          ranking: 150,
          courses: 1,
          tags: ["Business", "Triple Accredited", "International"],
        },
      ],
    };

    return universityData[normalizedCountryId] || [];
  }, [normalizedCountryId]);

  const filteredUniversities = React.useMemo(() => {
    if (selected === "all") return universities;

    if (selected === "top-ranked") {
      return universities.filter((uni) => uni.ranking <= 50);
    }

    if (selected === "research") {
      return universities.filter((uni) => uni.tags.includes("Research"));
    }

    return universities;
  }, [selected, universities]);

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
            <BreadcrumbItem>{countryData.name}</BreadcrumbItem>
          </Breadcrumbs>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Study in{" "}
                <span className="text-gradient-primary">
                  {countryData.name}
                </span>
              </h1>
              <p className="text-xl text-foreground-600 mb-8">
                {countryData.description}
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                    <Icon icon="lucide:building" className="text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">
                      {countryData.universities}
                    </p>
                    <p className="text-xs text-foreground-500">Universities</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                    <Icon icon="lucide:book-open" className="text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">{countryData.courses}</p>
                    <p className="text-xs text-foreground-500">Courses</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button
                  color="primary"
                  endContent={<Icon icon="lucide:arrow-right" />}
                  as={Link}
                  to="#universities"
                >
                  Explore Universities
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
                  src={`${countryData.imageId}`}
                  alt={countryData.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary-100 rounded-full z-0"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary-100 rounded-full z-0"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Information Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Key Information</h2>
            <p className="text-foreground-500 max-w-2xl mx-auto">
              Essential details about studying in {countryData.name}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Average Tuition",
                value: countryData.avgTuition,
                icon: "lucide:wallet",
              },
              {
                title: "Cost of Living",
                value: countryData.costOfLiving,
                icon: "lucide:home",
              },
              {
                title: "Work Rights",
                value: countryData.workRights,
                icon: "lucide:briefcase",
              },
              {
                title: "Intakes",
                value: countryData.intakes,
                icon: "lucide:calendar",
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
                    <p className="text-foreground-500">{info.value}</p>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Universities Section */}
      <section id="universities" className="py-16 bg-default-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                Universities in {countryData.name}
              </h2>
              <p className="text-foreground-500">
                Explore top educational institutions
              </p>
            </div>
            <Tabs
              selectedKey={selected}
              onSelectionChange={(key) => setSelected(String(key))}
              variant="light"
              color="primary"
              radius="full"
              className="mt-4 md:mt-0"
            >
              <Tab key="all" title="All" />
              <Tab key="top-ranked" title="Top Ranked" />
              <Tab key="research" title="Research" />
            </Tabs>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredUniversities.map((university) => (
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

          {filteredUniversities.length === 0 && (
            <div className="text-center py-12">
              <p className="text-foreground-500">
                No universities found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Visa & Scholarships Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                  <Icon
                    icon="lucide:file-check"
                    className="text-primary text-xl"
                  />
                </div>
                <h2 className="text-2xl font-bold">Visa Information</h2>
              </div>
              <p className="text-foreground-600 mb-6">{countryData.visaInfo}</p>
              <Button
                as={Link}
                to="/contact"
                variant="flat"
                color="primary"
                endContent={<Icon icon="lucide:arrow-right" />}
              >
                Get Visa Assistance
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                  <Icon icon="lucide:award" className="text-primary text-xl" />
                </div>
                <h2 className="text-2xl font-bold">Scholarships</h2>
              </div>
              <p className="text-foreground-600 mb-6">
                {countryData.scholarships}
              </p>
              <Button
                as={Link}
                to="/contact"
                variant="flat"
                color="primary"
                endContent={<Icon icon="lucide:arrow-right" />}
              >
                Scholarship Guidance
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                Ready to Study in {countryData.name}?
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
                  to="#universities"
                  variant="bordered"
                  size="lg"
                  className="font-medium text-white border-white"
                >
                  Explore Universities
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
