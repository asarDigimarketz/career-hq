import React from "react";
import { Link } from "react-router-dom";
import { Card, CardBody, Chip, Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface UniversityCardProps {
  id: string;
  name: string;
  location: string;
  imageId: string;
  countryId: string;
  ranking: number;
  courses: number;
  tags: string[];
}

export const UniversityCard: React.FC<UniversityCardProps> = ({
  id,
  name,
  location,
  imageId,
  countryId,
  ranking,
  courses,
  tags,
}) => {
  return (
    <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.3 }}>
      <Card className="overflow-hidden border border-default-200">
        <CardBody className="p-0">
          <div className="relative h-40 overflow-hidden">
            <img
              src={`${imageId}`}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-lg font-semibold line-clamp-2">{name}</h3>
              {ranking && (
                <Chip
                  color="primary"
                  variant="flat"
                  size="sm"
                  startContent={
                    <Icon icon="lucide:award" className="text-xs" />
                  }
                >
                  Rank #{ranking}
                </Chip>
              )}
            </div>

            <div className="flex items-center gap-1 text-foreground-500 mb-3">
              <Icon icon="lucide:map-pin" className="text-sm" />
              <span className="text-sm">{location}</span>
            </div>

            <div className="flex gap-2 mb-4 flex-wrap">
              {tags.map((tag, index) => (
                <Chip key={index} size="sm" variant="flat" color="default">
                  {tag}
                </Chip>
              ))}
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-1">
                <Icon icon="lucide:book-open" className="text-primary" />
                <span className="text-sm">{courses} Courses</span>
              </div>
            </div>

            <Button
              as={Link}
              to={`/study-abroad/${countryId}/${id}`}
              color="primary"
              fullWidth
              endContent={<Icon icon="lucide:arrow-right" />}
            >
              View Courses
            </Button>
          </div>
        </CardBody>
      </Card>
    </motion.div>
  );
};
