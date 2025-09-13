import React from "react";
import { Link } from "react-router-dom";
import { Card, CardBody, Chip, Button, Divider } from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { Course } from "../types/course";

interface CourseCardProps extends Course {
  countryId?: string;
  universityId?: string;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  serialNo,
  university,
  programName,
  campus,
  duration,
  openIntakes,
  intakeYear,
  ieltsScore,
  ieltsNoBandLessThan,
  pteScore,
  pteNoBandLessThan,
  yearlyTuitionFees,
  countryId = "new-zealand",
  universityId = "toi-ohomai",
  toeflScore,
  gmatScore,
  greScore,
  workExperience,
  studyLevel,
}) => {
  const intakeMonths = openIntakes.split(", ");

  return (
    <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.3 }}>
      <Card className="border border-default-200">
        <CardBody className="p-4">
          <div className="flex justify-between items-start mb-2">
            <Chip size="sm" color="primary" variant="flat">
              {studyLevel || "Master's"}
            </Chip>
            <Chip size="sm" color="secondary" variant="flat">
              {intakeYear}
            </Chip>
          </div>

          <h3 className="text-lg font-semibold mb-1">{programName}</h3>
          <p className="text-foreground-500 text-sm mb-2">{university}</p>
          <p className="text-foreground-400 text-xs mb-4">📍 {campus}</p>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Icon icon="lucide:clock" className="text-primary" />
              <span className="text-sm">{duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon icon="lucide:wallet" className="text-primary" />
              <span className="text-sm">{yearlyTuitionFees}</span>
            </div>
          </div>

          <Divider className="my-3" />

          <div className="mb-4">
            <p className="text-sm font-medium mb-2">Intake Months:</p>
            <div className="flex flex-wrap gap-2">
              {intakeMonths.map((month: string, index: number) => (
                <Chip key={index} size="sm" variant="flat" color="default">
                  {month}
                </Chip>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm font-medium mb-2">Requirements:</p>
            <div className="space-y-1 text-xs">
              <div>
                IELTS: {ieltsScore} (min {ieltsNoBandLessThan})
              </div>
              {pteScore && (
                <div>
                  PTE: {pteScore} (min {pteNoBandLessThan || "N/A"})
                </div>
              )}
              {toeflScore && <div>TOEFL: {toeflScore}</div>}
              {gmatScore && <div>GMAT: {gmatScore}+</div>}
              {greScore && <div>GRE: {greScore}+</div>}
              {workExperience && <div>Experience: {workExperience}</div>}
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              as={Link}
              to={`/study-abroad/${countryId}/${universityId}/${serialNo}`}
              color="primary"
              className="flex-1"
            >
              View Details
            </Button>
            <Button
              as={Link}
              to="/contact"
              color="primary"
              variant="flat"
              className="flex-1"
            >
              Apply Now
            </Button>
          </div>
        </CardBody>
      </Card>
    </motion.div>
  );
};
